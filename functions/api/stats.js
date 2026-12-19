/* Greetingz usage totals for Billion's own dashboard.
   GET /api/stats?days=30 with header "Authorization: Bearer <STATS_KEY>".
   STATS_KEY is a secret set in the Cloudflare Pages project settings. */
const ALLOWED_ORIGIN = "https://workshub.me";

function cors(extra) {
  return Object.assign({
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Headers": "Authorization",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Cache-Control": "no-store",
    "Vary": "Origin"
  }, extra || {});
}

export function onRequestOptions() {
  return new Response(null, { status: 204, headers: cors() });
}

export async function onRequestGet({ request, env }) {
  const auth = request.headers.get("Authorization") || "";
  if (!env.STATS_KEY || auth !== "Bearer " + env.STATS_KEY) {
    return new Response("Unauthorized", { status: 401, headers: cors() });
  }
  if (!env.DB) {
    return new Response(JSON.stringify({ error: "D1 database not bound as DB" }), {
      status: 503, headers: cors({ "Content-Type": "application/json" })
    });
  }
  const url = new URL(request.url);
  const days = Math.min(365, Math.max(1, parseInt(url.searchParams.get("days") || "30", 10) || 30));
  const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
  const rows = await env.DB.prepare(
    "SELECT day, occasion, kind, lang, n FROM daily WHERE day >= ?1 ORDER BY day DESC, occasion, kind"
  ).bind(since).all();
  const perDay = {};
  for (const r of rows.results) perDay[r.day] = (perDay[r.day] || 0) + r.n;
  return new Response(JSON.stringify({ since, perDay, rows: rows.results }), {
    headers: cors({ "Content-Type": "application/json" })
  });
}
