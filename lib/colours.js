// Each contender's colour on a market's page (Parth, 29 Nov 2026: "palette yes"). Standard practice, and how Polymarket
// and Kalshi do it: a colour belongs to the contender, never to its rank, so it stays when someone is overtaken.
//
// The palette, four slots (tested with a colour-vision checker: every pair distinct, also for colour-blind readers):
//   1 neel #3f46c8 · 2 kesar #df6a12 · 3 firozi #0b8fb3 · 4 jamuni #a52a8c      (the page holds them as --c1…--c4)
// Green and red are never used: they mean a move.
//
// - `cl` on a card: { contender's name: slot }. The first reading gives slots by rank (1 to the leader); each later one
//   copies them forward from the last (found by any of the card's addresses, like "Added"). A contender new to the top
//   four takes a free slot, or the slot of one who has fallen out of the top four. No extra storage: it rides in the
//   reading.
// - A match keeps home 1, draw 2, away 3, but a side may wear its own colour (config team_colours) when that colour is
//   clearly different from the other side, the draw, green, red and the page, and readable on it (`tc` on the match:
//   { home, away }). Otherwise the palette.
import { readFileSync } from "node:fs";

const CFG = JSON.parse(readFileSync(new URL("../config/consensus.json", import.meta.url), "utf8"));
const SLOTS = 4, PALETTE = ["#3f46c8", "#df6a12", "#0b8fb3", "#a52a8c"], UP = "#178149", DOWN = "#c8372c", SURFACE = "#f6f7f8";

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
export function teamColours(title) {
  const sides = String(title || "").replace(/^.*?:\s*/, "").split(/\s+vs?\.?\s+/i);
  if (sides.length !== 2) return null;
  const [h, a] = sides.map(s => TEAM[fold(s)]);
  const home = h && usable(h, a ? [a] : [PALETTE[2]]) ? h : null, away = a && usable(a, [home || PALETTE[0]]) ? a : null;
  return home || away ? { ...(home ? { home } : {}), ...(away ? { away } : {}) } : null;
}

const cards = r => [...(r?.board || []), ...(r?.topics || []).flatMap(t => t.items || []), ...(r?.misc || []), ...(r?.world || []), ...(r?.movers || [])].filter(c => c?.u && !c.st);
const urls = c => [c.u, ...(c.a || []).map(x => x.url)].filter(Boolean);

export function stampColours(out, last) {
  const before = new Map();
  for (const c of cards(last)) if (c.cl) for (const u of urls(c)) if (!before.has(u)) before.set(u, c.cl);
  for (const c of cards(out)) {
    const names = (c.o || []).map(o => o.name);
    if (names.length < 2) continue;                                   // a yes/no question has one line, always slot 1
    const prev = urls(c).map(u => before.get(u)).find(Boolean) || {};
    const cl = {};
    for (const [n, s] of Object.entries(prev)) if (names.includes(n) && s >= 1 && s <= SLOTS) cl[n] = s;
    // The top four always have a colour; whoever has dropped out of the top four gives theirs up first, lowest first.
    const top = names.slice(0, SLOTS);
    for (const n of top) {
      if (cl[n]) continue;
      const used = new Set(Object.values(cl));
      let s = [1, 2, 3, 4].find(x => !used.has(x));
      if (!s) { const out4 = names.filter(x => cl[x] && !top.includes(x)).at(-1); s = cl[out4]; delete cl[out4]; }
      if (s) cl[n] = s;
    }
    c.cl = cl;
  }
  for (const t of out.topics || []) for (const m of t.next || []) { const tc = teamColours(m.t); if (tc) m.tc = tc; }
  return out;
}
