// Fetches Andaaza's icons from Iconify once and writes them into public/index.html (between ICONS:BEGIN and
// ICONS:END), so the page never calls Iconify at run time. Run by hand when the list below changes:
//   npm run icons
// Subject icons from Reicon (MIT, github.com/dqev/reicon; npm "reicon", a dev dependency: read from node_modules, not
// the network), outline weight; the rest from Material Symbols, rounded (Apache 2.0); brand marks from Simple Icons
// (CC0), single-colour by design. Trademarks belong to their owners.
import { readFileSync, writeFileSync } from "node:fs";
import { optimize } from "svgo";

const ICON_LIST = {
  // Subjects (Parth, 29 Nov 2026: Reicon): the tile of a market with no logo of its own.
  "a:sport": "reicon:Football", "a:tech": "reicon:Cpu", "a:money": "reicon:ChartTrend",
  "a:world": "reicon:Globe2", "a:screen": "reicon:Clapperboard", "a:misc": "reicon:Shapes",
  "a:moves": "reicon:TrendUp", "a:globe": "reicon:Globe",
  "t:f1": "reicon:Flag", "t:football": "reicon:Football", "t:cricket": "material-symbols:sports-cricket-rounded",
  "t:tennis": "reicon:Tennis", "t:nba": "reicon:Basketball", "t:ai": "reicon:Cpu",
  "t:money": "reicon:ChartTrend", "t:india": "reicon:Flag2", "t:world": "reicon:Globe2",
  "t:film": "reicon:Film", "t:ott": "reicon:Tv", "t:celebs": "reicon:Star", "t:watch": "reicon:ClapperboardPlay",
  "u:moon": "material-symbols:dark-mode-rounded", "u:sun": "material-symbols:light-mode-rounded", "u:poster": "material-symbols:filter-frames-rounded", "u:speak": "material-symbols:volume-up-rounded",
  "s:instagram": "simple-icons:instagram", "s:linkedin": "simple-icons:linkedin", "u:retro": "material-symbols:radio-rounded", "s:claude": "simple-icons:claude",
  // Film studios (Parth, 29 Nov 2026): the tile of a box-office market, from config/consensus.json "studios". Disney is
  // already in the logo library; Marvel, Universal, Lionsgate and A24 are in no free icon set.
  "st:warnerbros": "simple-icons:warnerbros", "st:sony": "simple-icons:sony",
  // From thesvg (MIT package; these marks CC0; github.com/glincker/thesvg): ":mono" draws it in one colour (currentColor).
  // (Paramount's mark there is its 90th-anniversary badge and DreamWorks' is unreadable at tile size: left out.)
  "st:marvel": "thesvg:marvel-studios",
  // From logos-apps (github.com/ln-dev7/logos-apps; fetched here once, never by the page): marks for what a title names.
  // What a question is about, for tiles with no logo (config title_icons): Reicon where it has one, else Tabler (MIT).
  "ti:alien": "tabler:alien", "ti:game": "reicon:Gamepad", "ti:ship": "tabler:ship", "ti:oil": "tabler:barrel", "ti:war": "tabler:swords",
  "ti:rocket": "reicon:Rocket", "ti:bank": "reicon:Bank", "ti:receipt": "reicon:Receipt", "ti:crown": "reicon:Crown", "ti:trophy": "reicon:Trophy",
  "ti:music": "reicon:MusicNote", "ti:ticket": "reicon:Ticket", "ti:tv": "reicon:Tv", "ti:math": "reicon:Math", "ti:chart": "reicon:ChartLine",
  "tm:time": "logosapps:time", "tm:rockstar": "logosapps:rockstar-games", "tm:rottentomatoes": "logosapps:rotten-tomatoes", "tm:nbc": "logosapps:nbc",
};

async function build(WANT) {
  const byPrefix = {};
  for (const [k, v] of Object.entries(WANT)) { const [p, n, mode] = v.split(":");
    if (p === "logosapps") { (byPrefix.logosapps ||= new Map()).set(n, [...(byPrefix.logosapps.get(n) || []), k]); continue; }
    if (p === "thesvg") { (byPrefix.thesvg ||= new Map()).set(`${n}:${mode || ""}`, [...(byPrefix.thesvg.get(`${n}:${mode || ""}`) || []), k]); continue; } (byPrefix[p] ||= new Map()).set(n, [...(byPrefix[p].get(n) || []), k]); }
  const out = {};
  for (const [p, names] of Object.entries(byPrefix)) {
    if (p === "logosapps") {
      for (const [n, keys] of names) {
        const r = await fetch(`https://raw.githubusercontent.com/ln-dev7/logos-apps/master/logos/${n}.svg`); if (!r.ok) { console.error(`missing logosapps:${n}`); continue; }
        const svg = optimize(await r.text(), { multipass: true, floatPrecision: 1, plugins: ["preset-default", "removeDimensions", "removeTitle"] }).data;
        let vb = (svg.match(/viewBox="([^"]+)"/) || [])[1]; const wh = svg.match(/width="(\d+)"[^>]*height="(\d+)"/); if (!vb) vb = wh ? `0 0 ${wh[1]} ${wh[2]}` : "0 0 64 64";
        const fill = (svg.match(/^<svg[^>]*\sfill="([^"]+)"/) || [])[1];
        const body = svg.replace(/^<svg[^>]*>|<\/svg>$/g, ""), out1 = fill ? `<g fill="${fill}">${body}</g>` : body;
        for (const k of keys) out[k] = [vb, out1];
      }
      continue;
    }
    // thesvg: each mark's SVG from node_modules (read, never fetched); ":mono" strips its colours for one-colour use.
    if (p === "thesvg") {
      for (const [nm, keys] of names) {
        const [n, mode] = nm.split(":"), m = await import(`@thesvg/icons/${n}`), raw = m.default.svg;
        let svg = optimize(raw, { multipass: true, floatPrecision: 1, plugins: ["preset-default", "removeDimensions", ...(mode === "mono" ? [{ name: "removeAttrs", params: { attrs: ["fill", "style", "stroke"] } }] : [])] }).data;
        const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1] || "0 0 24 24";
        let body = svg.replace(/^<svg[^>]*>|<\/svg>$/g, "");
        if (mode === "mono") body = `<g fill="currentColor">${body}</g>`;
        for (const k of keys) out[k] = [vb, body];
      }
      continue;
    }
    // Reicon: each icon file carries its weights as SVG markup (O outline, F filled), 24×24.
    if (p === "reicon") {
      for (const [n, keys] of names) {
        const src = readFileSync(`node_modules/reicon/icons/${n}.js`, "utf8"), body = (src.match(/\bO:\s*`([\s\S]*?)`/) || [])[1];
        if (!body) { console.error(`missing reicon:${n}`); continue; }
        const svg = optimize(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`, { multipass: true, floatPrecision: 1, plugins: ["preset-default"] }).data;
        for (const k of keys) out[k] = ["0 0 24 24", svg.replace(/^<svg[^>]*>|<\/svg>$/g, "")];
      }
      continue;
    }
    const r = await fetch(`https://api.iconify.design/${p}.json?icons=${[...names.keys()].join(",")}`);
    const j = await r.json();
    for (const [n, keys] of names) {
      const icon = j.icons?.[n] || j.icons?.[j.aliases?.[n]?.parent];
      if (!icon) { console.error(`missing ${p}:${n}`); continue; }
      const w = icon.width || j.width || 24, h = icon.height || j.height || 24;
      // Marks are drawn at 14 to 54 px: one decimal of a 24-unit box is plenty.
      const svg = optimize(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${icon.body}</svg>`, { multipass: true, floatPrecision: w > 100 ? 0 : 1, plugins: ["preset-default"] }).data;
      const body = svg.replace(/^<svg[^>]*>|<\/svg>$/g, "");
      for (const k of keys) out[k] = [`0 0 ${w} ${h}`, body];
    }
  }
  const bodies = [], ref = {};
  for (const [k, v] of Object.entries(out)) { const key = v.join("|"); let i = bodies.findIndex(b => b.join("|") === key); if (i < 0) i = bodies.push(v) - 1; ref[k] = i; }
  const block = `// ICONS:BEGIN (generated by scripts/icons.mjs from Reicon (MIT) and Iconify: Material Symbols, Simple Icons; do not edit by hand)\nconst ICONS = {};\n{ const B = ${JSON.stringify(bodies)}, R = ${JSON.stringify(ref)}; for (const k in R) ICONS[k] = B[R[k]]; }\n// ICONS:END`;
  return { block, count: Object.keys(out).length };
}
const put = (file, block, anchor) => {
  const src = readFileSync(file, "utf8");
  const next = /\/\/ ICONS:BEGIN[\s\S]*?\/\/ ICONS:END/.test(src) ? src.replace(/\/\/ ICONS:BEGIN[\s\S]*?\/\/ ICONS:END/, block) : src.replace(anchor, `${block}\n${anchor}`);
  if (next === src && !src.includes(block)) throw new Error(`no place for icons in ${file}`);
  writeFileSync(file, next);
};
const C = await build(ICON_LIST);
put("public/index.html", C.block, "const $ = s => document.querySelector(s);");
console.log(`icons: ${C.count} into public/index.html (${(C.block.length / 1024).toFixed(1)} KB)`);
