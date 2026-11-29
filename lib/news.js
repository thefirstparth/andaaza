// Headlines about a market, from Google News's public RSS search (Parth, 29 Nov 2026, chose this knowing Google's
// terms describe the feed as for personal use). No AI: a headline is kept only when it names what the market is about.
//   1. The market's names: capitalised words and phrases in the question ("Fed", "Real Madrid", "Israel") and its leader
//      when the leader is a name ("Google", "Gadi Eizenkot"). Role words ("Prime Minister", "Decision") don't count.
//   2. Its other words, with common synonyms ("increase" also matches "hike" and "raise").
//   3. A headline must carry the question's names (all of them, or two when there are more) and at least one more of
//      the market's words; a match's headline names both sides. The deadline ("December", "2026") is never a topic
//      word. Betting sites' templates, live blogs and stat pages go. Near-duplicates are kept once; three at most.
// If Google doesn't answer, the market's page simply shows no headlines.
const FEED = "https://news.google.com/rss/search";
const STOP = new Set(("will the a an by before after in on of end which what who when where why how be is are was next released release " +
  "announce announces announced winner win wins price hit reach this week year top many much does do get than more less over under any again " +
  "out as for to with at from its it or and vs v not no yes there their his her they new first last 1st 2nd 3rd 2026 2027 2028 2029 2030").split(" "));
const MONTH = /^(january|february|march|april|may|june|july|august|september|october|november|december)$/i;
// Words that sound like names in a title but say nothing about which story it is.
// Exchanges write titles in Title Case ("Qatar Grand Prix: Driver Winner"), so common title words are listed here.
const ROLE = new Set(("which will what who when how prime minister president decision winner winners champion champions election elections next largest " +
  "highest best top company companies market markets price prices chance end world league cup grand prix main race game match season series party " +
  "ceo us uk eu un driver drivers constructor constructors standings place finish finisher final finals score scorer points goals opening weekend " +
  "box office show shows movie movies film album song artist award awards open tournament rank ranking chart rate rates interest release launch " +
  "model models total number most more over under above below between before after day days month year years week weeks round stage").split(" "));
// Words too general to tell one story from another; they never count as the question's own.
const WEAK = new Set("company companies highest most biggest people thing things someone anyone team teams player players season".split(" "));
// Pages that are not news about the question: tickets, betting tips, previews of odds, streams.
const JUNK = /\b(betting|bet|odds|prediction market|predictions?|picks?|tips?|tickets?|billets|live stream|live score|follow live|live blog|live updates|game updates|play-by-play|box score|stats|match cent(re|er)|polymarket|kalshi|live price|price today|stock quote|price chart|preview|highlights|how to watch|where to watch|lineups?|face .* on (jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d+|play .* on (jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d+)\b/i;
// Sites that publish betting templates, never news (Parth, 29 Nov 2026: "Kenrich Williams And Thunder Face Bucks").
const NOT_NEWS = /^(fanduel|draftkings|betmgm|caesars|covers|action network|oddsshark|odds shark|sportsline|sportsbook|bettingpros|pickswise|dimers|oddschecker|polymarket|kalshi|binance|coinmarketcap|coingecko|investing\.com|tradingview|marketbeat|stocktitan)/i;
const SYN = {
  fed: ["fed", "federal reserve", "fomc", "powell"], increase: ["increase", "hike", "hikes", "raise", "raises", "rises"],
  decrease: ["decrease", "cut", "cuts", "lower", "lowers"], change: ["change", "hold", "holds", "pause", "unchanged"],
  decision: ["decision", "rate", "rates", "meeting"], bps: ["bps", "basis points", "basis point"], election: ["election", "vote", "polls", "poll"],
  ceo: ["ceo", "chief executive"], best: ["best", "leaderboard", "ranking", "rankings", "tops", "top spot", "beats", "outperforms", "most powerful", "smartest"], ai: ["ai", "artificial intelligence"], model: ["model", "models", "llm"],
  ceasefire: ["ceasefire", "truce"], invade: ["invade", "invasion", "ground troops", "ground war", "ground offensive"],
  largest: ["largest company", "biggest company", "most valuable", "market cap", "market value", "market capitalisation", "market capitalization", "trillion"], champion: ["champion", "title", "trophy"],
  tariff: ["tariff", "tariffs", "duties"], oil: ["oil", "crude", "brent"], rupee: ["rupee", "inr"], inflation: ["inflation", "cpi"],
};
// What Google is asked for a word whose stories use other words ("largest company" is reported as market value).
const ASK = { largest: '"market cap"' };
const norm = t => ` ${String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']s\b/g, "").replace(/[^a-z0-9$% ]+/g, " ").replace(/\s+/g, " ").trim()} `;
// A word or its plural ("company" is also "companies"), or any of its synonyms.
const forms = w => [w, w.endsWith("y") ? w.slice(0, -1) + "ies" : w + "s", w.endsWith("s") ? w.slice(0, -1) : w];
const has = (text, w) => (SYN[w] || [w]).some(x => forms(x).some(f => text.includes(` ${f} `)));
// A club's or team's name without its suffix ("Real Madrid CF" is "Real Madrid"); a long name also by its last word
// when that word is distinctive ("Deportivo Alavés" is found as "Alavés", but "Real Madrid" never as "Madrid").
const GENERIC = new Set("madrid city united real club town athletic sporting county rovers wanderers albion".split(" "));
const SPELL = { laliga: "la liga", epl: "premier league", ucl: "champions league", "u s": "us" };
const nameHit = (h, n) => { if (SPELL[norm(n).trim()] && h.includes(` ${SPELL[norm(n).trim()]} `)) return true; const core = n.replace(/\b(FC|CF|AFC|SC|CD|RC|Club|Inc\.?|Ltd\.?)\b/g, "").replace(/\s+/g, " ").trim(), w = core.split(" ");
  return h.includes(norm(core)) || (w.length > 1 && w.at(-1).length >= 5 && !GENERIC.has(w.at(-1).toLowerCase()) && h.includes(norm(w.at(-1)))); };
const decode = s => String(s).replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).trim();

// The names in a question: runs of capitalised words (and acronyms), not the first word, not role words.
function namesIn(text, isTitle) {
  const words = String(text).replace(/\([^)]*\)/g, " ").replace(/[?!.,:;"“”]/g, " ").split(/\s+/).filter(Boolean), out = []; let run = [];
  const flush = () => { if (run.length) out.push(run.join(" ")); run = []; };
  words.forEach((w, i) => { const lw = w.toLowerCase(), cap = /^[A-Z0-9][\p{L}\p{N}&.'-]*$/u.test(w) && !/^\d+$/.test(w);
    if (cap && !STOP.has(lw) && !ROLE.has(lw) && !MONTH.test(w)) run.push(w); else flush(); });
  flush();
  return [...new Set(out)];
}
// A leader that is a name ("Google", "Gadi Eizenkot"), not a range, a date or yes/no.
const leaderName = l => (l && !/^(yes|no|draw|other|by\b|above|below|\$|\d|<|>)/i.test(l) && /^[A-Z]/.test(l) ? l.replace(/:.*$|\s*\(.*\)$/, "").replace(/^the\s+/i, "").trim() : "");

export async function headlines(question, leader = "") {
  const q = String(question).slice(0, 200), lead = leaderName(String(leader).slice(0, 60));
  const names = namesIn(q, true).slice(0, 4), leadN = lead ? [lead] : [];
  const words = [...new Set(norm(q.replace(/\([^)]*\)/g, " ")).trim().split(" ").filter(w => w.length > 1 && !STOP.has(w) && !WEAK.has(w) && !MONTH.test(w) && !/^\d+$/.test(w)))];
  // A match ("Thunder vs. Bucks"): both sides must be named.
  const sides = /\bvs?\.?\s/i.test(q) ? q.replace(/^.*?:\s*/, "").split(/\s+vs?\.?\s+/i).map(x => x.replace(/[?()]/g, "").trim()).filter(Boolean) : [];
  const leadWords = lead ? [] : [...new Set(norm(leader).trim().split(" ").filter(w => w.length > 1 && !STOP.has(w) && !/^\d+$/.test(w)))];
  // What Google is asked: the names in quotes, the leader, and the question's most telling words.
  const search = sides.length === 2 ? sides.map(x => `"${x}"`).join(" ") : [...names.map(n => `"${n.replace(/\b(FC|CF|AFC|SC|CD|RC)\b/g, "").trim()}"`), ...leadN.map(n => `"${n}"`), ...words.filter(w => !names.some(n => norm(n).includes(` ${w} `))).slice(0, 3).map(w => ASK[w] || w)].join(" ");
  if (!search.trim()) return [];
  const r = await fetch(`${FEED}?q=${encodeURIComponent(`${search} when:7d`)}&hl=en-IN&gl=IN&ceid=IN:en`, { signal: AbortSignal.timeout(8000), headers: { accept: "application/rss+xml" } });
  if (!r.ok) throw new Error(`${r.status}`);
  const xml = await r.text(), tag = (it, t) => decode((it.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || "");
  const items = xml.split("<item>").slice(1).map(it => { const source = tag(it, "source"), title = tag(it, "title").replace(new RegExp(`\\s+-\\s+${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`), "");
    return { t: title, src: source, url: tag(it, "link"), at: Date.parse(tag(it, "pubDate")) || 0 }; }).filter(x => x.t && /^https:\/\//.test(x.url));
  // Keep a headline only when it is about this market (see the top of this file).
  const need = names.length <= 2 ? names.length : 2, own = words.filter(w => !names.some(n => norm(n).includes(` ${w} `))), needW = Math.min(own.length >= 3 ? 2 : 1, own.length), others = [...words, ...leadWords].filter(w => !names.some(n => norm(n).includes(` ${w} `)));
  const scored = items.map(x => { const h = norm(x.t), nHit = names.filter(n => nameHit(h, n)).length, lHit = leadN.some(n => h.includes(norm(n))) ? 1 : 0, wHit = others.filter(w => has(h, w)).length;
    const ok = sides.length === 2 ? sides.every(n => nameHit(h, n)) // a match: both sides, nothing else asked
      : nHit >= need && wHit >= needW && nHit + lHit + wHit >= 2 && (!leadN.length || lHit || wHit >= needW + 1)
        && (names.length || own.length); // no names and no words of its own: nothing would tell its stories apart
    return { ...x, score: nHit * 3 + lHit * 2 + wHit, ok: ok && !JUNK.test(x.t) && !NOT_NEWS.test(x.src) }; }).filter(x => x.ok);
  // The same story on several sites: kept once, the newest.
  const toks = t => new Set(norm(t).trim().split(" ").filter(w => w.length > 3)), same = (a, b) => { const A = toks(a), B = toks(b), i = [...A].filter(w => B.has(w)).length; return i / Math.min(A.size || 1, B.size || 1) >= 0.6; };
  const out = [];
  for (const x of scored.sort((a, b) => b.at - a.at)) if (!out.some(o => same(o.t, x.t))) out.push(x);
  return out.sort((a, b) => b.score - a.score || b.at - a.at).slice(0, 3).map(({ score, ok, ...x }) => ({ ...x, at: new Date(x.at).toISOString() }));
}
