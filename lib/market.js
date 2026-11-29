// What moved a market, in facts the exchanges publish themselves (no news search, no AI): a match's live score, and
// the biggest bets placed on it. Read when someone opens the market's page; nothing is stored.
//   Polymarket: the event (gamma-api: score, period, minute for sports) and each market's trades (data-api v2,
//               only trades of at least MIN_CASH dollars).
//   Kalshi:     the event's markets and their trades (trade-api v2); a game's score from its "milestone" and
//               live data (scores, quarter or half, clock).
// `scoreOnly` skips the trades: the home page asks only for the scores of matches in play.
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

async function polymarket(slug, scoreOnly) {
  const e = (await get(`${GAMMA}/events?slug=${encodeURIComponent(slug)}`))?.[0];
  if (!e) return null;
  // The live score, only for a match Polymarket is following (it gives a score or a minute).
  let live = e.score || e.elapsed || e.period ? { score: e.score || "", period: e.period || "", minute: e.elapsed || "", live: !!e.live, ended: !!e.ended,
    start: e.startTime || null, teams: (e.teams || []).map(t => ({ name: t.name, side: t.ordering })) } : null;
  // Cricket: Polymarket gives no score and settles by ESPNcricinfo, so the score is ESPN's (cricketScore above).
  if (!live && (/espncricinfo|cricket/i.test(`${e.resolutionSource} ${slug}`) || /^cr/i.test(slug))) live = await cricketScore(e.title, e.startTime);
  if (scoreOnly) return { live, bets: [] };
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
      const who = named ? t.outcome : (m.groupItemTitle || "Yes").replace(/^Draw \(.*\)$/, "Draw");
      const forIt = named ? buy : buy === yes, chance = named ? price : yes ? price : 1 - price;
      bets.push({ at: t.timestamp, cash: Math.round(t.size * price), who, for: forIt, chance: pct(chance) });
    }
  }
  return { live, bets };
}

// A Kalshi game's score: its milestone (found by the event's ticker), then that milestone's live data. Soccer gives
// home_score/away_score, basketball and the like home_points/away_points, with the period and the clock.
const LIVE = /^(in_?progress|live|halftime|half_time)$/i, DONE = /^(closed|complete|completed|finished|final|ended)$/i;
async function kalshiScore(ticker) {
  try {
    const ms = (await get(`${KS}/milestones?related_event_ticker=${encodeURIComponent(ticker.toUpperCase())}&limit=5`)).milestones || [];
    const m = ms.find(x => x.category === "Sports" && x.type && x.id); if (!m) return null;
    const d = (await get(`${KS}/live_data/${encodeURIComponent(m.type)}/milestone/${m.id}`)).live_data?.details; if (!d) return null;
    const h = d.home_score ?? d.home_points, a = d.away_score ?? d.away_points, st = String(d.status || d.widget_status || "");
    // Names: the milestone's own, else its title ("Away at Home", or "Home vs Away").
    const t = String(m.title || ""), at = t.split(" at "), vs = t.split(/ vs\.? /);
    const home = m.details?.home_team_name || (at.length === 2 ? at[1] : vs[0]) || "", away = m.details?.away_team_name || (at.length === 2 ? at[0] : vs[1]) || "";
    const unit = d.period_type || d.period_unit || "", per = d.period ? (/quarter/i.test(unit) ? `Q${d.period}` : /half/i.test(unit) ? `${d.period}H` : `P${d.period}`) : "";
    const clock = d.period_remaining_time && d.period_remaining_time !== "00:00" ? d.period_remaining_time : "";
    if (h == null && a == null) return null;
    return { score: `${h ?? 0}-${a ?? 0}`, period: per, minute: d.minute || d.clock_minute || "", clock, live: LIVE.test(st) || /live|in_?progress/i.test(d.widget_status || ""),
      ended: DONE.test(st) || /finish|complete/i.test(d.widget_status || ""), start: m.start_date || null, teams: [{ name: home, side: "home" }, { name: away, side: "away" }] };
  } catch { return null; }
}

// A cricket match's score. Neither exchange publishes one, and both settle cricket by ESPNcricinfo, so it is read from
// ESPN's public score panel (every live and recent match, free, no key; Parth, 29 Nov 2026). The match is found by its
// two sides' names and its start (within a day). If ESPN doesn't answer, there is no score; nothing else changes.
const ESPN_CRICKET = "https://site.api.espn.com/apis/site/v2/sports/cricket/scorepanel";
const fold = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\b(men|women|xi)\b/g, "").replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim();
export async function cricketScore(title, start) {
  const sides = String(title || "").replace(/^.*?:\s*/, "").split(/\s+vs?\.?\s+/i).map(fold).filter(Boolean);
  if (sides.length !== 2) return null;
  try {
    const j = await get(ESPN_CRICKET, 6000), k = Date.parse(start || "") || 0;
    for (const sc of j.scores || []) for (const e of sc.events || []) {
      const c = e.competitions?.[0], cs = c?.competitors || []; if (cs.length !== 2) continue;
      const names = cs.map(t => fold(t.team?.displayName));
      if (!sides.every(x => names.includes(x)) || (k && Math.abs(Date.parse(e.date) - k) > 864e5)) continue;
      const st = c.status || {}, state = st.type?.state, home = cs.find(t => t.homeAway === "home") || cs[0], away = cs.find(t => t !== home);
      const runs = t => String(t.score || "").replace(/\s*\(.*\)$/, "") || (t.linescores?.some(l => l.runs || l.wickets) ? "" : "Yet to bat");
      const overs = t => (String(t.score || "").match(/\(([\d.]+) ov\)/) || [])[1] || "";
      // ESPN keeps a Test "in" progress overnight; its description says Stumps (or Lunch, Tea, Rain…) when play has stopped.
      const pause = state === "in" && /stumps|lunch|tea|drinks|rain|delay|bad light|break|interval/i.test(st.type?.description || "") ? st.type.description : "";
      return { cricket: true, live: state === "in" && !pause, ...(pause ? { paused: pause } : {}), ended: state === "post", start: e.date,
        period: String(st.session || "").replace(/\s+/g, " ").replace(/Day (\d+) Session (\d+)/, "Day $1 · Session $2"), note: st.summary || st.type?.detail || "",
        home: { name: home.team.displayName, code: home.team.abbreviation, runs: runs(home), overs: overs(home), bat: !!home.linescores?.at(-1)?.isBatting },
        away: { name: away.team.displayName, code: away.team.abbreviation, runs: runs(away), overs: overs(away), bat: !!away.linescores?.at(-1)?.isBatting },
        source: "ESPNcricinfo" };
    }
  } catch {}
  return null;
}
const CRICKET_K = /^KX(CRICKET|TESTMATCH|IPL|T20|ODI|ASIACUP|.*CRICKET)/i;

async function kalshi(ticker, scoreOnly) {
  // Kalshi's cricket events have no live data: the score comes from ESPN, found by the event's title and time.
  const cric = CRICKET_K.test(ticker) ? get(`${KS}/events/${encodeURIComponent(ticker.toUpperCase())}`).then(j => cricketScore(j.event?.title, j.event?.markets?.[0]?.open_time || j.event?.strike_date)).catch(() => null) : null;
  if (scoreOnly) return { live: (await cric) || await kalshiScore(ticker), bets: [] };
  const live = cric ? cric.then(x => x || kalshiScore(ticker)) : kalshiScore(ticker);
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
  return { live: await live, bets };
}

export async function marketFacts(url, scoreOnly = false) {
  const m = SOURCE.exec(url || ""); if (!m) throw new Error("not a Polymarket or Kalshi market address");
  const out = m[2] ? await polymarket(m[2], scoreOnly) : await kalshi(m[3], scoreOnly);
  if (!out) return null;
  // The newest first, at most KEEP of them; the page picks the biggest within the range it is showing.
  out.bets = out.bets.sort((a, b) => b.at - a.at).slice(0, KEEP);
  return out;
}
