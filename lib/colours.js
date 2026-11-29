// Each contender's colour on a market's page (Parth, 29 Nov 2026: "palette yes"; "at least our favourites should have a
// distinct colour"). Standard practice, and how Polymarket and Kalshi do it: a colour belongs to the contender, never to
// its rank, so it stays when someone is overtaken.
//
// The palette (checked with a colour-vision validator: every pair distinct, also for colour-blind readers):
//   1 neel #3f46c8: only ever someone Parth follows (config follow, minus follow_rivals), on every market
//   2 kesar #df6a12 · 3 firozi #0b8fb3 · 4 jamuni #a52a8c: everyone else      (the page holds them as --c1…--c4)
// Green and red are never used: they mean a move. The chart draws the two likeliest, so three colours for the rest are
// enough (a fourth, such as brown or slate, read as grey or clashed with kesar).
//
// - `cl` on a card: { contender's name: slot }. A favourite takes 1 (a second favourite in the same market, as in
//   Alcaraz v Djokovic, takes an ordinary slot so the two lines differ). The rest keep the slot the last reading gave
//   them (found by any of the card's addresses, like "Added"); a newcomer to the top three takes a free slot or the
//   slot of whoever has fallen out of the top three. No extra storage: it rides in the reading.
// - A match: the draw is kesar; a favourite side neel; the other sides firozi (home) and jamuni (away), unless a side
//   has its own colour (config team_colours) that is clearly different from the rest, green, red and the page, and
//   readable on it (`tc` on the match: { side's name: colour }).
import { readFileSync } from "node:fs";

const CFG = JSON.parse(readFileSync(new URL("../config/consensus.json", import.meta.url), "utf8"));
const PALETTE = ["#3f46c8", "#df6a12", "#0b8fb3", "#a52a8c"], REST = [2, 3, 4], UP = "#178149", DOWN = "#c8372c", SURFACE = "#f6f7f8";

// OKLab distance ×100 (the colour checker's measure; 15 or more reads as clearly different) and WCAG contrast.
const lin = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const rgb = h => [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255));
const oklab = h => { const [r, g, b] = rgb(h), l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
const dE = (a, b) => { const p = oklab(a), q = oklab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) * 100; };
const lum = h => { const [r, g, b] = rgb(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const usable = (h, others) => /^#[0-9a-f]{6}$/i.test(h) && contrast(h, SURFACE) >= 3 && [UP, DOWN, PALETTE[1], ...others].every(o => dE(h, o) >= 15);

const fold = t => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\b(fc|cf|afc)\b/g, "").replace(/\s+/g, " ").trim();
const TEAM = Object.fromEntries(Object.entries(CFG.team_colours || {}).filter(([k]) => !k.startsWith("$")).map(([k, v]) => [fold(k), v]));
// Someone Parth follows (supports): the same whole-word rule as the reading's follows ("India", "Indian"; never
// "Indiana"), minus the rivals he follows only to watch.
const FOLLOW = (CFG.follow || []).filter(f => !(CFG.follow_rivals || []).includes(f));
const fav = name => { const t = ` ${String(name || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim()} `;
  return FOLLOW.some(f => new RegExp(` ${f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(n|ns)? `).test(t)); };

const cards = r => [...(r?.board || []), ...(r?.topics || []).flatMap(t => t.items || []), ...(r?.misc || []), ...(r?.world || []), ...(r?.movers || [])].filter(c => c?.u && !c.st);
const urls = c => [c.u, ...(c.a || []).map(x => x.url)].filter(Boolean);

// A match's colours: { side or "Draw": slot } and, when clear, its sides' own colours.
function matchColours(m) {
  const sides = String(m.t || "").replace(/^.*?:\s*/, "").split(/\s+vs?\.?\s+/i).map(x => x.trim());
  const names = (m.o || []).map(o => o.name), cl = {};
  const draw = names.find(n => /^draw/i.test(n)); if (draw) cl[draw] = 2;
  const side = k => names.find(n => fold(n) === fold(sides[k])) || sides[k];
  const [h, a] = [side(0), side(1)], hf = fav(h), af = fav(a) && !hf;
  cl[h] = hf ? 1 : 3; cl[a] = af ? 1 : 4;
  // Their own colours, for sides that are not a favourite, when each is clearly different from everything else shown.
  const tc = {}, shown = [PALETTE[0], PALETTE[1]];
  for (const [n, isFav] of [[h, hf], [a, af]]) { const hex = TEAM[fold(n)]; if (!isFav && hex) tc[n] = hex; }
  const own = Object.entries(tc);
  for (const [n, hex] of own) { const other = own.find(([x]) => x !== n)?.[1] || PALETTE[cl[n === h ? a : h] - 1]; if (!usable(hex, [other, ...shown.filter(x => x !== PALETTE[0] || hf || af)])) delete tc[n]; }
  return { cl, tc: Object.keys(tc).length ? tc : null };
}

export function stampColours(out, last) {
  const before = new Map();
  for (const c of cards(last)) if (c.cl) for (const u of urls(c)) if (!before.has(u)) before.set(u, c.cl);
  for (const c of cards(out)) {
    const names = (c.o || []).map(o => o.name);
    if (names.length < 2) continue;                                   // a yes/no question has one line
    const prev = urls(c).map(u => before.get(u)).find(Boolean) || {};
    const cl = {}, f = names.find(fav);
    if (f) cl[f] = 1;                                                 // a favourite is always neel
    for (const [n, s] of Object.entries(prev)) if (n !== f && names.includes(n) && REST.includes(s) && !Object.values(cl).includes(s)) cl[n] = s;
    // The top three others always have a colour; whoever has dropped out of the top three gives theirs up first.
    const top = names.filter(n => n !== f).slice(0, 3);
    for (const n of top) {
      if (cl[n]) continue;
      const used = new Set(Object.values(cl));
      let s = REST.find(x => !used.has(x));
      if (!s) { const gone = names.filter(x => cl[x] && x !== f && !top.includes(x)).at(-1); s = cl[gone]; delete cl[gone]; }
      if (s) cl[n] = s;
    }
    c.cl = cl;
  }
  for (const t of out.topics || []) for (const m of t.next || []) { const { cl, tc } = matchColours(m); m.cl = cl; if (tc) m.tc = tc; else delete m.tc; }
  return out;
}
