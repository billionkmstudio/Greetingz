/* Short link /r/<id> for group cards: forwards to the card's own occasion
   page with ?r=<id>. A #fragment (the manage key) is kept by the browser. */
export async function onRequestGet({ params, env }) {
  const id = String(params.id || "");
  let path = "/";
  if (/^[A-Za-z0-9]{12}$/.test(id) && env.DB) {
    try {
      const row = await env.DB.prepare("SELECT occasion, lang FROM group_cards WHERE recv_id = ?1").bind(id).first();
      if (row) path = (row.lang === "en" ? "/en/" : "/") + (row.occasion === "christmas" ? "" : row.occasion);
    } catch (e) { /* fall back to the home page, which says the card can't be found */ }
  }
  return new Response(null, {
    status: 302,
    headers: { Location: path + "?r=" + encodeURIComponent(id), "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }
  });
}
