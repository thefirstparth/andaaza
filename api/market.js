import { marketFacts, SOURCE } from "../lib/market.js";

// GET /api/market?u=<the market's Polymarket or Kalshi address>[&only=score]
// What moved it, in facts the exchanges publish: a match's live score and the biggest bets of the past week
// (lib/market.js). Read only when a market's page is opened, and cached at the edge: a minute while a match is
// live, ten minutes otherwise, so traffic never multiplies the exchanges' reads. If an exchange doesn't answer,
// the page simply leaves this part out.
export async function GET(req) {
  const q = new URL(req.url).searchParams, u = q.get("u") || "", scoreOnly = q.get("only") === "score";
  if (!SOURCE.test(u)) return Response.json({ error: "Give u=<a Polymarket event or Kalshi market address>." }, { status: 400, headers: { "cache-control": "no-store" } });
  try {
    const f = await marketFacts(u, scoreOnly);
    if (!f) return Response.json({ error: "No such market." }, { status: 404, headers: { "cache-control": "public, s-maxage=600" } });
    const ttl = f.live?.live ? 60 : scoreOnly ? 120 : 600;
    return Response.json(f, { headers: { "cache-control": `public, s-maxage=${ttl}, stale-while-revalidate=${ttl * 5}` } });
  } catch {
    return Response.json({ error: "The exchange didn't answer." }, { status: 502, headers: { "cache-control": "no-store" } });
  }
}
