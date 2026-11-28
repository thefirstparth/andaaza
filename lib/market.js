// What moved a market, in facts the exchanges publish themselves (no news search, no AI): a match's live score, and
// the biggest bets placed on it. Read when someone opens the market's page; nothing is stored.
//   Polymarket: the event (gamma-api: score, period, minute for sports) and each market's trades (data-api v2,
//               only trades of at least MIN_CASH dollars).
//   Kalshi:     the event's markets and their trades (trade-api v2).
// A bet is told as plain facts: how much, on whom, for or against, at what chance, and when.
const GAMMA = "https://gamma-api.polymarket.com", DATA = "https://data-api.polymarket.com/v2", KS = "https://api.elections.kalshi.com/trade-api/v2";
const MIN_CASH = 500, WEEK = 7 * 86400, KEEP = 80;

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
const arr = v => { try { return Array.isArray(v) ? v : JSON.parse(v || "[]"); } catch { return []; } };
const pct = v => Math.round(v * 1000) / 10;

// A market's address on either exchange, as Andaaza's readings write it.
export const SOURCE = /^https:\/\/(polymarket\.com\/event\/([a-z0-9-]{3,200})|kalshi\.com\/markets\/[a-z0-9-]+\/[a-z0-9-]+\/([a-z0-9.-]{3,120}))$/i;

async function polymarket(slug) {
  const e = (await get(`${GAMMA}/events?slug=${encodeURIComponent(slug)}`))?.[0];
  if (!e) return null;
  // The live score, only for a match Polymarket is following (it gives a score or a minute).
  const live = e.score || e.elapsed || e.period ? { score: e.score || "", period: e.period || "", minute: e.elapsed || "", live: !!e.live, ended: !!e.ended,
    start: e.startTime || null, teams: (e.teams || []).map(t => ({ name: t.name, side: t.ordering })) } : null;
  // The busiest few markets of the event (a match has three: each side and the draw).
  const mk = (e.markets || []).filter(m => m.conditionId && m.active !== false).sort((a, b) => (b.volume24hr || 0) - (a.volume24hr || 0)).slice(0, 6);
  const now = Date.now() / 1000;
  const lists = await Promise.all(mk.map(m => get(`${DATA}/trades?condition=${m.conditionId}&limit=100&filter_type=CASH&filter_amount=${MIN_CASH}`).then(j => ({ m, d: j.data || [] })).catch(() => ({ m, d: [] }))));
  const bets = [];
  for (const { m, d } of lists) {
    const outs = arr(m.outcomes), named = !(outs[0] === "Yes" && outs[1] === "No");
    for (const t of d) {
      if (!(t.timestamp > now - WEEK)) continue;
      const yes = t.outcome_index === 0, buy = t.side === "BUY", price = Number(t.price);
      // Named outcomes (one side or the other): the trade is about the outcome it names. Yes/No: about the market's
      // contender (its group title, e.g. "Real Madrid CF" or "Draw"), and No is a bet against it.
      const who = named ? t.outcome : m.groupItemTitle || "Yes";
      const forIt = named ? buy : buy === yes, chance = named ? price : yes ? price : 1 - price;
      bets.push({ at: t.timestamp, cash: Math.round(t.size * price), who, for: forIt, chance: pct(chance) });
    }
  }
  return { live, bets };
}

async function kalshi(ticker) {
  const j = await get(`${KS}/events/${encodeURIComponent(ticker.toUpperCase())}?with_nested_markets=true`);
  const mk = (j.event?.markets || j.markets || []).filter(m => m.ticker).sort((a, b) => Number(b.volume_24h_fp ?? b.volume_24h ?? 0) - Number(a.volume_24h_fp ?? a.volume_24h ?? 0)).slice(0, 6);
  const now = Math.floor(Date.now() / 1000), bets = [];
  await Promise.all(mk.map(async m => {
    try {
      const d = await get(`${KS}/markets/trades?ticker=${m.ticker}&min_ts=${now - WEEK}&limit=1000`);
      for (const t of d.trades || []) {
        const yesP = Number(t.yes_price_dollars), noP = Number(t.no_price_dollars), n = Number(t.count_fp ?? t.count), yes = t.taker_side === "yes";
        const cash = Math.round(n * (yes ? yesP : noP));
        if (!(cash >= MIN_CASH)) continue;
        bets.push({ at: Math.floor(Date.parse(t.created_time) / 1000), cash, who: m.yes_sub_title || m.title || "Yes", for: yes, chance: pct(yesP) });
      }
    } catch {}
  }));
  return { live: null, bets };
}

export async function marketFacts(url) {
  const m = SOURCE.exec(url || ""); if (!m) throw new Error("not a Polymarket or Kalshi market address");
  const out = m[2] ? await polymarket(m[2]) : await kalshi(m[3]);
  if (!out) return null;
  // The newest first, at most KEEP of them; the page picks the biggest within the range it is showing.
  out.bets = out.bets.sort((a, b) => b.at - a.at).slice(0, KEEP);
  return out;
}
