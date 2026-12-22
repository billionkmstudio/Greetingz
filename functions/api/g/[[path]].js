/* Greetingz group cards (集體留言卡) — Cloudflare Pages Function.
   All routes live under /api/g. Needs the D1 database bound as DB with the
   tables from schema-group.sql. Optional secret TURNSTILE_SECRET: when set,
   creating a card and adding a message need a Turnstile token.

   Routes
     POST   /api/g                         create a card -> { id, recvId, adminToken }
     GET    /api/g/:id                     public view for people signing
     POST   /api/g/:id/m                   add a message -> { msgId, editToken }
     GET    /api/g/:id/m/:mid              read own message   (X-Edit-Token)
     PUT    /api/g/:id/m/:mid              edit own message   (X-Edit-Token)
     DELETE /api/g/:id/m/:mid              delete own message (X-Edit-Token)
     GET    /api/g/:id/admin               organiser view with all messages (Authorization: Bearer)
     POST   /api/g/:id/admin/finish        close the card now
     POST   /api/g/:id/admin/settings      change deadline / notify email
     DELETE /api/g/:id/admin/m/:mid        delete any message
     DELETE /api/g/:id/admin               delete the whole card
     GET    /api/g/r/:recvId               recipient view (only once closed)
     POST   /api/g/r/:recvId/reply         recipient's reply to everyone

   Privacy: messages are kept until 12 months after the card is sent, then
   deleted. Tokens are random and only their SHA-256 hashes are stored. */

const OCCASIONS = new Set(["christmas", "birthday", "thankyou", "newyear", "cny", "solstice", "anniversary"]);
const LANGS = new Set(["zh", "en"]);
const SIGN_COLORS = new Set(["ink", "navy", "gold", "wine"]);
const LIMITS = { name: 40, to: 40, title: 60, organiser: 40, body: 300, reply: 500, messages: 200, strokes: 60, points: 3000 };
const DAY = 86400000;
const KEEP_AFTER_SENT = 365 * DAY;
const MAX_OPEN = 60 * DAY;

/* ---------- helpers ---------- */
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const fail = (code, status = 400) => json({ error: code }, status);
const now = () => new Date();
const iso = (d) => d.toISOString();

const ALPHA = "23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
function randomId(len) {
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  let s = "";
  for (const b of bytes) s += ALPHA[b % ALPHA.length];
  return s;
}
async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
/* constant-time compare of two hex strings */
function sameHash(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/* trims, removes control characters; returns null when empty or too long */
function cleanText(v, max, { multiline = false, optional = false } = {}) {
  if (v === undefined || v === null || v === "") return optional ? "" : null;
  if (typeof v !== "string") return null;
  let s = v.replace(multiline ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "");
  if (multiline) s = s.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n");
  s = s.trim();
  if (!s) return optional ? "" : null;
  if ([...s].length > max) return null;
  return s;
}

/* signature strokes: [[ [x,y], ... ], ...] in pad units (x 0..1, y 0..1/3) */
function cleanSign(v) {
  if (v === undefined || v === null) return { ok: true, value: null };
  if (!Array.isArray(v) || v.length > LIMITS.strokes) return { ok: false };
  let points = 0;
  const out = [];
  for (const stroke of v) {
    if (!Array.isArray(stroke)) return { ok: false };
    const st = [];
    for (const p of stroke) {
      if (!Array.isArray(p) || p.length !== 2) return { ok: false };
      const x = Number(p[0]), y = Number(p[1]);
      if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1 || y < 0 || y > 0.34) return { ok: false };
      st.push([Math.round(x * 1000) / 1000, Math.round(y * 1000) / 1000]);
    }
    points += st.length;
    if (st.length) out.push(st);
  }
  if (points > LIMITS.points) return { ok: false };
  return { ok: true, value: out.length ? JSON.stringify(out) : null };
}
const cleanColor = (c) => (SIGN_COLORS.has(c) ? c : "ink");

async function readBody(request, maxBytes = 40000) {
  const text = await request.text();
  if (text.length > maxBytes) return { error: "too_large" };
  try { return { body: JSON.parse(text || "{}") }; } catch (e) { return { error: "bad_json" }; }
}

async function turnstileOk(env, token, request) {
  if (!env.TURNSTILE_SECRET) return true;            /* not set up yet: allow */
  if (typeof token !== "string" || !token) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const j = await r.json();
    return !!j.success;
  } catch (e) { return false; }
}

/* a card past its deadline is closed; mark it so the first time we notice */
async function loadCard(env, field, value) {
  const card = await env.DB.prepare(`SELECT * FROM group_cards WHERE ${field} = ?1`).bind(value).first();
  if (!card) return null;
  if (new Date(card.expires_at) < now()) return null;
  if (card.status === "open" && new Date(card.deadline) <= now()) {
    const sent = card.deadline;
    const expires = iso(new Date(new Date(sent).getTime() + KEEP_AFTER_SENT));
    await env.DB.prepare("UPDATE group_cards SET status = 'done', sent_at = ?2, expires_at = ?3 WHERE id = ?1 AND status = 'open'")
      .bind(card.id, sent, expires).run();
    card.status = "done"; card.sent_at = sent; card.expires_at = expires;
  }
  return card;
}

async function counts(env, cardId) {
  const r = await env.DB.prepare(
    "SELECT COUNT(*) AS n, SUM(CASE WHEN sign IS NOT NULL THEN 1 ELSE 0 END) AS signed FROM group_messages WHERE card_id = ?1"
  ).bind(cardId).first();
  return { count: r?.n || 0, signedCount: r?.signed || 0 };
}

const publicCard = (c) => ({
  id: c.id, occasion: c.occasion, tpl: c.tpl, lang: c.lang,
  to: c.to_name, title: c.title, organiser: c.organiser,
  deadline: c.deadline, status: c.status, sentAt: c.sent_at,
});
const reply = (c) => (c.reply || c.reply_sign
  ? { text: c.reply || "", sign: c.reply_sign ? JSON.parse(c.reply_sign) : null, signColor: c.reply_color || "ink", at: c.reply_at }
  : null);
const messageOut = (m) => ({
  id: m.id, name: m.name, text: m.body,
  sign: m.sign ? JSON.parse(m.sign) : null, signColor: m.sign_color || "ink",
  createdAt: m.created_at, updatedAt: m.updated_at,
});

async function isAdmin(request, card) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  return !!token && sameHash(await sha256(token), card.admin_hash);
}

/* delete expired cards and their messages, a few at a time */
async function cleanup(env) {
  const old = await env.DB.prepare("SELECT id FROM group_cards WHERE expires_at < ?1 LIMIT 20").bind(iso(now())).all();
  for (const row of old.results || []) {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM group_messages WHERE card_id = ?1").bind(row.id),
      env.DB.prepare("DELETE FROM group_cards WHERE id = ?1").bind(row.id),
    ]);
  }
}

/* ---------- handlers ---------- */
async function createCard(request, env, ctx) {
  const { body, error } = await readBody(request, 4000);
  if (error) return fail(error);
  if (!(await turnstileOk(env, body.turnstile, request))) return fail("bot_check", 403);
  const occasion = String(body.occasion || "");
  const lang = String(body.lang || "");
  const tpl = String(body.tpl || "");
  if (!OCCASIONS.has(occasion) || !LANGS.has(lang) || !/^[A-Za-z0-9_-]{1,40}$/.test(tpl)) return fail("bad_card");
  const to = cleanText(body.to, LIMITS.to);
  const title = cleanText(body.title, LIMITS.title);
  const organiser = cleanText(body.organiser, LIMITS.organiser);
  if (to === null) return fail("bad_to");
  if (title === null) return fail("bad_title");
  if (organiser === null) return fail("bad_organiser");
  const deadline = new Date(body.deadline);
  const t = now();
  if (isNaN(deadline) || deadline.getTime() < t.getTime() + 10 * 60000 || deadline.getTime() > t.getTime() + MAX_OPEN) return fail("bad_deadline");

  const id = randomId(10), recvId = randomId(12), adminToken = randomId(32);
  const expires = iso(new Date(deadline.getTime() + KEEP_AFTER_SENT));
  await env.DB.prepare(
    "INSERT INTO group_cards (id, recv_id, admin_hash, occasion, tpl, lang, to_name, title, organiser, deadline, status, created_at, expires_at) " +
    "VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 'open', ?11, ?12)"
  ).bind(id, recvId, await sha256(adminToken), occasion, tpl, lang, to, title, organiser, iso(deadline), iso(t), expires).run();
  if (ctx && ctx.waitUntil) ctx.waitUntil(cleanup(env).catch(() => {}));
  return json({ id, recvId, adminToken }, 201);
}

async function publicView(env, id) {
  const card = await loadCard(env, "id", id);
  if (!card) return fail("not_found", 404);
  const out = { card: publicCard(card), ...(await counts(env, id)) };
  if (card.status === "done") out.reply = reply(card);
  return json(out);
}

async function addMessage(request, env, id) {
  const card = await loadCard(env, "id", id);
  if (!card) return fail("not_found", 404);
  if (card.status !== "open") return fail("closed", 409);
  const { body, error } = await readBody(request);
  if (error) return fail(error);
  if (!(await turnstileOk(env, body.turnstile, request))) return fail("bot_check", 403);
  const name = cleanText(body.name, LIMITS.name);
  const text = cleanText(body.text, LIMITS.body, { multiline: true });
  const sign = cleanSign(body.sign);
  if (name === null) return fail("bad_name");
  if (text === null) return fail("bad_text");
  if (!sign.ok) return fail("bad_sign");
  const { count } = await counts(env, id);
  if (count >= LIMITS.messages) return fail("full", 409);
  const msgId = randomId(10), editToken = randomId(32), t = iso(now());
  await env.DB.prepare(
    "INSERT INTO group_messages (id, card_id, name, body, sign, sign_color, edit_hash, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?8)"
  ).bind(msgId, id, name, text, sign.value, cleanColor(body.signColor), await sha256(editToken), t).run();
  return json({ msgId, editToken }, 201);
}

async function ownMessage(request, env, id, mid) {
  const card = await loadCard(env, "id", id);
  if (!card) return fail("not_found", 404);
  const msg = await env.DB.prepare("SELECT * FROM group_messages WHERE id = ?1 AND card_id = ?2").bind(mid, id).first();
  const token = request.headers.get("X-Edit-Token") || "";
  if (!msg || !token || !sameHash(await sha256(token), msg.edit_hash)) return fail("not_found", 404);

  if (request.method === "GET") return json({ message: messageOut(msg), card: publicCard(card) });
  if (card.status !== "open") return fail("closed", 409);
  if (request.method === "DELETE") {
    await env.DB.prepare("DELETE FROM group_messages WHERE id = ?1").bind(mid).run();
    return json({ ok: true });
  }
  if (request.method === "PUT") {
    const { body, error } = await readBody(request);
    if (error) return fail(error);
    const name = cleanText(body.name, LIMITS.name);
    const text = cleanText(body.text, LIMITS.body, { multiline: true });
    const sign = cleanSign(body.sign);
    if (name === null) return fail("bad_name");
    if (text === null) return fail("bad_text");
    if (!sign.ok) return fail("bad_sign");
    await env.DB.prepare("UPDATE group_messages SET name = ?2, body = ?3, sign = ?4, sign_color = ?5, updated_at = ?6 WHERE id = ?1")
      .bind(mid, name, text, sign.value, cleanColor(body.signColor), iso(now())).run();
    return json({ ok: true });
  }
  return fail("method", 405);
}

async function admin(request, env, id, rest) {
  const card = await loadCard(env, "id", id);
  if (!card || !(await isAdmin(request, card))) return fail("not_found", 404);
  const m = request.method;

  if (m === "GET" && rest.length === 0) {
    const rows = await env.DB.prepare("SELECT * FROM group_messages WHERE card_id = ?1 ORDER BY created_at DESC").bind(id).all();
    const msgs = (rows.results || []).map(messageOut);
    return json({
      card: { ...publicCard(card), recvId: card.recv_id, notifyEmail: card.notify_email || "" },
      reply: reply(card), messages: msgs,
      count: msgs.length, signedCount: msgs.filter((x) => x.sign).length,
    });
  }
  if (m === "POST" && rest[0] === "finish" && rest.length === 1) {
    if (card.status === "open") {
      const t = now();
      await env.DB.prepare("UPDATE group_cards SET status = 'done', sent_at = ?2, expires_at = ?3 WHERE id = ?1")
        .bind(id, iso(t), iso(new Date(t.getTime() + KEEP_AFTER_SENT))).run();
    }
    return json({ ok: true, recvId: card.recv_id });
  }
  if (m === "POST" && rest[0] === "settings" && rest.length === 1) {
    const { body, error } = await readBody(request, 2000);
    if (error) return fail(error);
    if (body.deadline !== undefined) {
      if (card.status !== "open") return fail("closed", 409);
      const d = new Date(body.deadline), t = now();
      if (isNaN(d) || d.getTime() < t.getTime() + 10 * 60000 || d.getTime() > new Date(card.created_at).getTime() + MAX_OPEN) return fail("bad_deadline");
      await env.DB.prepare("UPDATE group_cards SET deadline = ?2, expires_at = ?3 WHERE id = ?1")
        .bind(id, iso(d), iso(new Date(d.getTime() + KEEP_AFTER_SENT))).run();
    }
    if (body.notifyEmail !== undefined) {
      const e = cleanText(body.notifyEmail, 120, { optional: true });
      if (e === null || (e && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))) return fail("bad_email");
      await env.DB.prepare("UPDATE group_cards SET notify_email = ?2 WHERE id = ?1").bind(id, e || null).run();
    }
    return json({ ok: true });
  }
  if (m === "DELETE" && rest[0] === "m" && rest.length === 2) {
    await env.DB.prepare("DELETE FROM group_messages WHERE id = ?1 AND card_id = ?2").bind(rest[1], id).run();
    return json({ ok: true });
  }
  if (m === "DELETE" && rest.length === 0) {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM group_messages WHERE card_id = ?1").bind(id),
      env.DB.prepare("DELETE FROM group_cards WHERE id = ?1").bind(id),
    ]);
    return json({ ok: true });
  }
  return fail("not_found", 404);
}

async function recipient(request, env, recvId, rest) {
  const card = await loadCard(env, "recv_id", recvId);
  if (!card || card.status !== "done") return fail("not_found", 404);   /* before closing nobody sees the messages */
  if (request.method === "GET" && rest.length === 0) {
    const rows = await env.DB.prepare("SELECT * FROM group_messages WHERE card_id = ?1 ORDER BY created_at ASC").bind(card.id).all();
    return json({ card: publicCard(card), reply: reply(card), messages: (rows.results || []).map(messageOut) });
  }
  if (request.method === "POST" && rest[0] === "reply" && rest.length === 1) {
    const { body, error } = await readBody(request);
    if (error) return fail(error);
    const text = cleanText(body.text, LIMITS.reply, { multiline: true, optional: true });
    const sign = cleanSign(body.sign);
    if (text === null) return fail("bad_text");
    if (!sign.ok) return fail("bad_sign");
    if (!text && !sign.value) return fail("bad_text");
    await env.DB.prepare("UPDATE group_cards SET reply = ?2, reply_sign = ?3, reply_color = ?4, reply_at = ?5 WHERE id = ?1")
      .bind(card.id, text || null, sign.value, cleanColor(body.signColor), iso(now())).run();
    return json({ ok: true });
  }
  return fail("not_found", 404);
}

/* ---------- router ---------- */
export async function onRequest(context) {
  if (!context.env.DB) return fail("not_configured", 503);
  try {
    return await route(context);
  } catch (e) {
    return fail("server", 500);
  }
}

async function route(context) {
  const { request, env, params } = context;
  const parts = (Array.isArray(params.path) ? params.path : params.path ? [params.path] : []).filter(Boolean);
  const m = request.method;
  {
    if (parts.length === 0) return m === "POST" ? createCard(request, env, context) : fail("method", 405);
    if (parts[0] === "r") {
      if (!/^[A-Za-z0-9]{12}$/.test(parts[1] || "")) return fail("not_found", 404);
      return recipient(request, env, parts[1], parts.slice(2));
    }
    const id = parts[0];
    if (!/^[A-Za-z0-9]{10}$/.test(id)) return fail("not_found", 404);
    if (parts.length === 1) return m === "GET" ? publicView(env, id) : fail("method", 405);
    if (parts[1] === "m" && parts.length === 2) return m === "POST" ? addMessage(request, env, id) : fail("method", 405);
    if (parts[1] === "m" && parts.length === 3) return ownMessage(request, env, id, parts[2]);
    if (parts[1] === "admin") return admin(request, env, id, parts.slice(2));
    return fail("not_found", 404);
  }
}
