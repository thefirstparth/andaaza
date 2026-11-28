import { histories, KEY, RANGES } from "../lib/history.js";

// GET /api/history?h=<key>[,<key>…]&r=1H|6H|1D|1W|1M|ALL|SPARK
// Price history for a market page's chart (up to 6 contenders) or the small week lines beside the rows (up to 90,
// r=SPARK). Read from the exchanges when asked and cached at the edge, so a chart costs the exchanges one read per
// quarter hour however many people open it. Nothing is stored. If an exchange is down, that line comes back empty
// and the page says there is no history just now; the rest of Andaaza is unaffected.
const TTL = { SPARK: 900, "1H": 60, "6H": 120, "1D": 600, "1W": 900, "1M": 3600, ALL: 3600 };
export async function GET(req) {
  const u = new URL(req.url), r = (u.searchParams.get("r") || "1M").toUpperCase();
  const keys = (u.searchParams.get("h") || "").split(",").map(s => s.trim()).filter(Boolean);
  const max = r === "SPARK" ? 90 : 6;
  if (!RANGES.includes(r) || !keys.length || keys.length > max || keys.some(k => !KEY.test(k)))
    return Response.json({ error: "Give h=<history keys> (comma-separated) and r=1H, 6H, 1D, 1W, 1M, ALL or SPARK." }, { status: 400, headers: { "cache-control": "no-store" } });
  const data = await histories(keys, r);
  const any = Object.values(data).some(p => p.length);
  return Response.json({ range: r, at: new Date().toISOString(), data }, { status: any ? 200 : 502,
    headers: { "cache-control": any ? `public, s-maxage=${TTL[r]}, stale-while-revalidate=86400` : "no-store" } });
}
