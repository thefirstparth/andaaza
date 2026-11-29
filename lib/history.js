// Price history for the charts, read from the exchanges' own public APIs when someone asks (nothing is stored).
// A history key names one contender: "pm:<Polymarket token>" or "ks:<Kalshi series>:<Kalshi market>"; the reading
// carries one per contender (lib/consensus.js, `h`). Ranges: 1H and 6H (minute by minute, for a match in play), 1D, 1W,
// 1M, ALL, and SPARK (the past 24 hours since 29 Nov 2026, so a row's line covers the same day as its change; about
// thirty points, for the small line beside each row). Points come back as [unix seconds, percent].
const PM = "https://clob.polymarket.com/prices-history", KS = "https://api.elections.kalshi.com/trade-api/v2";
export const KEY = /^(pm:\d{6,90}|ks:[A-Z0-9._-]{2,40}:[A-Z0-9._-]{2,80})$/;
export const RANGES = ["1H", "6H", "1D", "1W", "1M", "ALL", "SPARK"];
const DAY = 86400;

async function get(url, ms = 8000) {
  for (let t = 0; ; t++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(ms), headers: { accept: "application/json" } });
      if (r.status === 429 && t < 2) { await new Promise(res => setTimeout(res, 600 * 2 ** t)); continue; }
      if (!r.ok) throw new Error(`${r.status}`);
      return await r.json();
    } catch (e) { if (t >= 2) throw e; await new Promise(res => setTimeout(res, 400 * 2 ** t)); }
  }
}
const r1 = v => Math.round(v * 10) / 10;
const num = v => (v == null || v === "" || !Number.isFinite(Number(v)) ? null : Number(v));
// At most n points, evenly spaced by time, always keeping the last.
const thin = (pts, n) => { if (pts.length <= n) return pts; const out = [], step = (pts.length - 1) / (n - 1); for (let i = 0; i < n; i++) out.push(pts[Math.round(i * step)]); return out; };

async function polymarket(token, range) {
  const q = { "1H": ["1h", 1], "6H": ["6h", 2], "1D": ["1d", 10], "1W": ["1w", 60], "1M": ["1m", 240], ALL: ["max", 1440], SPARK: ["1d", 30] }[range];
  const j = await get(`${PM}?market=${token}&interval=${q[0]}&fidelity=${q[1]}`);
  return (j.history || []).filter(x => Number.isFinite(x.p)).map(x => [x.t, r1(x.p * 100)]);
}
async function kalshi(series, ticker, range) {
  const now = Math.floor(Date.now() / 1000);
  const q = { "1H": [3600, 1], "6H": [6 * 3600, 1], "1D": [DAY, 60], "1W": [7 * DAY, 60], "1M": [30 * DAY, 60], ALL: [730 * DAY, 1440], SPARK: [DAY, 60] }[range];
  const j = await get(`${KS}/series/${series}/markets/${ticker}/candlesticks?start_ts=${now - q[0]}&end_ts=${now}&period_interval=${q[1]}`);
  // An hour with no trade has no price: the middle of the best bid and ask stands in, as on Kalshi's own chart, but
  // only when someone is bidding and the two are within 10 points. An empty book (no bid, ask 1¢) is not a price:
  // it drew Germany at 0.5% in the Davis Cup while it traded at 33% (29 Nov 2026).
  const val = k => { const c = num(k.price?.close_dollars), b = num(k.yes_bid?.close_dollars), a = num(k.yes_ask?.close_dollars);
    return c != null ? c : b != null && a != null && b > 0 && a < 1 && a - b <= 0.1 ? (a + b) / 2 : null; };
  return (j.candlesticks || []).map(k => [k.end_period_ts, val(k)]).filter(x => x[1] != null && x[1] >= 0).map(([t, p]) => [t, r1(p * 100)]);
}
export async function history(key, range) {
  if (!KEY.test(key) || !RANGES.includes(range)) throw new Error("bad key or range");
  const [src, a, b] = key.split(":");
  const pts = src === "pm" ? await polymarket(a, range) : await kalshi(a, b, range);
  return range === "SPARK" ? thin(pts, 32) : thin(pts, 400);
}
// Several keys at once, a few at a time so neither exchange is flooded; a key that fails comes back empty.
export async function histories(keys, range) {
  const out = {}, list = [...new Set(keys)].filter(k => KEY.test(k));
  for (let i = 0; i < list.length; i += 6) {
    await Promise.all(list.slice(i, i + 6).map(async k => { try { out[k] = await history(k, range); } catch { out[k] = []; } }));
  }
  return out;
}
