import { headlines } from "../lib/news.js";

// GET /api/news?q=<the market's question>&l=<its leader>
// Headlines about one market (lib/news.js), asked only when its page is opened and cached at the edge for half an hour,
// so Google is asked at most twice an hour per market however many people look. Nothing is stored. If Google doesn't
// answer, the page leaves the headlines out.
export async function GET(req) {
  const p = new URL(req.url).searchParams, q = (p.get("q") || "").trim(), l = (p.get("l") || "").trim();
  if (q.length < 4 || q.length > 200 || l.length > 80) return Response.json({ error: "Give q=<a market's question> and optionally l=<its leader>." }, { status: 400, headers: { "cache-control": "no-store" } });
  try {
    const items = await headlines(q, l);
    return Response.json({ items }, { headers: { "cache-control": "public, s-maxage=1800, stale-while-revalidate=7200" } });
  } catch {
    return Response.json({ items: [], error: "Google News didn't answer." }, { status: 502, headers: { "cache-control": "no-store" } });
  }
}
