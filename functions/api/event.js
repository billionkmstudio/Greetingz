/* Greetingz anonymous usage counter (Cloudflare Pages Function).
   Counts how many cards are made, per day, card type and export format.
   Stores no content, IP address, cookie or identifier: one row per
   (day, occasion, kind) with a running total.
   Needs a D1 database bound as DB (see schema.sql). Without the binding
   it answers 204 and does nothing, so the site works before setup. */
const OCCASIONS = new Set(["christmas","birthday","thankyou","newyear","cny","solstice","anniversary"]);
const KINDS = new Set(["png-cover","png-inner","png-spread","share","video"]);
const LANGS = new Set(["zh","en"]);

export async function onRequestPost({ request, env }) {
  const done = new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  if (!env.DB) return done;
  let body;
  try {
    const text = await request.text();
    if (text.length > 200) return done;
    body = JSON.parse(text);
  } catch (e) { return done; }
  const occ = String(body.o || ""), kind = String(body.k || ""), lang = String(body.l || "");
  if (!OCCASIONS.has(occ) || !KINDS.has(kind) || !LANGS.has(lang)) return done;
  const day = new Date().toISOString().slice(0, 10);   /* UTC day */
  try {
    await env.DB.prepare(
      "INSERT INTO daily (day, occasion, kind, lang, n) VALUES (?1, ?2, ?3, ?4, 1) " +
      "ON CONFLICT(day, occasion, kind, lang) DO UPDATE SET n = n + 1"
    ).bind(day, occ, kind, lang).run();
  } catch (e) { /* never break the page over a counter */ }
  return done;
}

export function onRequest() {
  return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
}
