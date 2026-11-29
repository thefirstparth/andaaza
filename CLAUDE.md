# Andaaza (अंदाज़ा): context for a new session

> **The first rule, above every other: Andaaza must stay fully functional forever, whether or not Claude (or any AI,
> or anyone) is around to look after it. Judge every decision by that.** In practice:
> - Nothing at run time may depend on Claude or any AI, a scheduled job, a person, or a session. (Optional Gemini notes
>   ran 26 Sep to 1 Oct 2026 and were removed; the site now calls no AI at all.)
> - Prefer plain, long-lived web standards and free public data over clever or new features; anything newer must
>   fall back gracefully in browsers that lack it.
> - Every outside dependency (a source, storage, fonts, the host) needs a fallback, so the page degrades, never breaks.
> - Stay inside free tiers with room to spare; running out must mean "slower", never "down".
> - Keep it understandable to a stranger: choices live in `config/consensus.json` in plain words, and the README says
>   how to fix things by hand without code.
> - If a change would make Andaaza need ongoing care to keep working, don't make it; propose another way.

Read this first. It is the whole story so far: what Andaaza is, how it works, every decision Parth made (and the ones
he rejected), the mistakes already fixed, and how he likes to work. The README covers day-to-day upkeep.

## What it is
- **Andaaza** (Hindi/Urdu: an estimate, a guess, a rough calculation) shows what the world's prediction markets think,
  as **water levels**: every chance is a gauge filled to its percentage. Tagline: **"Watch the world change its mind."**
- Owner: **Parth Bhatia** (Bengaluru; Instagram @bearded.bhatia, LinkedIn /in/connectwithparth). He uses it to watch
  **trends**, not to bet or look at money. It is **public** (India and worldwide), so every label must be clear to a
  first-time visitor; flavour comes second.
- Live: **https://getandaaza.vercel.app** (poster: `/poster`). Repo: `thefirstparth/andaaza` (private). Vercel
  project: `getandaaza`. Storage: Blob store `andaaza-readings` (Mumbai, private).
- History: born inside The House of 1400 (Parth's daily newspaper site, repo `thefirstparth/house-of-1400`,
  house14.vercel.app) as "Pulse", renamed "Consensus", then "Andaaza"; moved to its own repo on 26 Sep 2026 with its
  git history. Old addresses (house14.vercel.app/andaaza, /consensus, /pulse, /markets, andaaza-live.vercel.app)
  redirect here from the paper's vercel.json. **The two sites must never depend on or link to each other.**

## Non-negotiables
1. **Must run forever without Claude.** Nothing depends on any AI (none is called). No scheduled job may be needed: the one
   helper schedule (GitHub's, below) only keeps readings fresh, and the site works the same without it. Everything decided at run time from
   live data and `config/consensus.json`. Plain, widely supported CSS/JS; fixed font metrics, not fragile tricks.
2. **No hardcoded markets or stories.** Choices are rules (regex patterns, thresholds), never named market IDs.
3. **Fast:** the page must show data in well under 3 s (5 s max), then update in the background.
4. **Free tier only** (Vercel Hobby, Blob free allowance). Writes are budgeted.
5. **Real QA before saying "done":** measure, screenshot laptop/phone/2560 in Day/Night/Retro, pages and posters.
   Parth has caught unverified claims before ("did we not do any QA?"); never claim alignment or correctness by eye.

## Architecture (tiny on purpose)
- `public/index.html`: the entire page (HTML+CSS+JS, no framework, no build). Icons are vendored between
  `ICONS:BEGIN/END` by `npm run icons` (Iconify: Material Symbols rounded + Simple Icons; the subject icons stand in
  as tiles for markets without a mark).
- `public/logos.js` + `public/marks/`: logos, flags, club crests and faces, copied by `npm run marks` from the shared
  library **thefirstparth/marks** (public; its README/CLAUDE.md hold the naming, sources, limits and the daily routine).
  Loaded after first paint as lazy pictures with `?v=hash`; never fetched from anyone at run time; without them names
  show bare. `/marks/version.json` is checked with each reading; a new version reloads only the name list and repaints
  marks (Parth: "refresh the logos… UI, not data").
- `api/consensus.js`: the only API. Serves the newest reading at once (instance memory, else Blob), and when it is
  over **15 min** old reads the markets again **in the background** (`waitUntil`). readings keep to the clock: one per quarter
  hour (:00/:15/:30/:45 IST), taken by the first visit after it begins; `next_at` = the next quarter hour; if overdue it
  returns `updating: true` (page shows "updating now", asks every 20 s and repaints by itself, no reload needed).
  Parth asked about 20 min; 15 stayed. **Background refresh** (Parth, 29 Nov 2026: "I always come back to old data"):
  GitHub's scheduler (`.github/workflows/refresh.yml`, free minutes of the private repo) calls `/api/consensus?refresh=1`
  every 30 minutes, which takes a reading only if one is due and waits for it; so a reading is about 30 minutes old at
  most even when nobody looks (GitHub's schedule can run late). Vercel's own scheduler was tried first: its free plan
  allows only one run a day ("Hobby accounts are limited to daily cron jobs"). Each run costs about a minute of
  GitHub's 2,000 free minutes a month (about 1,440 used); the job never fails, so GitHub sends no failure emails.
  Every 30 minutes because each reading is a Blob write: about 1,440 a month plus about 120 for Kalshi's index stays
  under the free allowance (every 15 minutes, about 2,900, would not). If the schedule ever stops, nothing breaks:
  visits take readings exactly as before. Fresh readings cached at the
  edge 60 s; overdue ones not cached. Very first visit ever: quick reading without Kalshi (~3 s), Kalshi follows.
- `lib/consensus.js`: reads **Polymarket** (busiest 400 + each subject's `pm_tags`), **Kalshi**, **Manifold**
  (play money, marked). Kalshi is read in full at most every **6 h** into a saved index of ~450 relevant events;
  between scans those markets are re-priced 100 per request (~4 s total instead of ~40 s). If a scan fails, the old
  index keeps being re-priced; retry after 1 h.
- `api/history.js` + `lib/history.js` (28 Nov 2026, for the redesign's charts): price history read from Polymarket's
  CLOB (`prices-history`) and Kalshi (`candlesticks`) when asked, never stored. Each outcome in a reading carries a key
  `h` ("pm:<token>" or "ks:<series>:<ticker>"); `?h=<keys>&r=1D|1W|1M|ALL|SPARK` (≤6 keys, ≤90 for SPARK, the week's
  ~32-point line for rows). Edge-cached 10–60 min, so traffic doesn't multiply exchange reads. Kalshi hours without a
  trade use the bid/ask middle. An exchange down → empty lines (502, not cached); the page must cope.
- `api/market.js` + `lib/market.js` (29 Nov 2026): "what moved it" for a market's page, from the exchanges' own public
  data only: Polymarket's event (gamma: `score`, `period`, `elapsed`, `live`, `ended`, `teams` for matches) and the
  biggest trades (data-api v2 `trades?condition=…&filter_type=CASH&filter_amount=500`); Kalshi's event markets and
  `markets/trades` (≥$500), and a Kalshi game's score from its milestone (`milestones?related_event_ticker=`, then
  `live_data/{type}/milestone/{id}`: home/away score or points, period, clock, status). Read when a page opens, never
  stored; edge-cached 60 s while a match is live, else 10 min. An exchange down → the section is left out.
  `&only=score` skips the trades: **match rows on every list show the live score** ("LIVE · 67′ 1–2 · Alavés") from
  kick-off to 4 h after, asked once a minute while shown (Parth, 29 Nov 2026: "if Polymarket and Kalshi publish live
  scores, we should add that"). One wording for a match's state everywhere (`matchState`): Live · 67′ / Live · Q4 3:12 /
  Half time / Full time / Kicks off 20:00 IST.
- `api/news.js` + `lib/news.js` (29 Nov 2026): **"In the news" on a market's page**, from Google News's public RSS
  search. Parth chose it knowing Google describes the feed as for personal use ("do this, but better": in the Daily
  Index's Fed list only 2 of 5 headlines were relevant). No AI: a headline is kept only when it names the question's
  names (capitalised phrases minus role/title words like "Grand Prix", "Decision", "Driver"; club suffixes FC/CF
  ignored; a long name also by a distinctive last word, "Alavés"), meets one of the question's own words (two when it
  has three or more; synonyms like increase→hike/raise; plurals), and, when the leader is a name, names the leader or
  one more word; tickets, betting tips, previews, live blogs and scores pages are dropped; the same story on several
  sites is kept once. Checked on Fed, best AI model, Real Madrid v Alavés, Qatar GP, Jensen Huang, Netflix and
  Avengers questions: all kept headlines on topic. Tightened the same night (Parth: Largest Company showed Apple TV
  shows; "why are we always showing 5?"): **three at most**; a question's deadline ("December", "2026") never counts
  as a topic word; a match's headline must name both sides; betting sites' templates (FanDuel…), live blogs, stat and
  price pages go; some ideas are asked and matched in reporters' words ("largest company" is market cap / most
  valuable; "best" also leaderboard/tops; "invade" is an invasion, not any attack). A question with no names and no
  words of its own shows no headlines: none beats wrong ones. Edge-cached 30 min; Google down → no headlines, nothing else.
- `lib/fx.js` (29 Nov 2026): **money in rupees.** The dollar's rate in rupees is read with each reading (ECB daily
  rate via Frankfurter, at most every 6 h; else open.er-api.com; else the last rate kept; else config `money.usd_inr`)
  and saved in it as `fx` (no extra writes). The page shows rupees by default; a ₹/$ button at the top right switches
  to dollars (remembered on the device). Parth: "the way USD is in million… it should be correctly done for INR".
  Rupees the Indian way: ₹850, ₹46,512 (1,00,000 grouping), ₹4.6L (lakh), ₹46L, ₹2.3Cr (crore), ₹3,720Cr, ₹1.2L Cr;
  dollars $850, $4.4k, $19k, $1.2m, $3.4bn; one decimal under 10 of a unit, and a value that rounds up is written in
  the next unit (never ₹100L). Manifold's play money stays Ṁ. A market's page says the rate and its date. Floors in
  config and /hidden stay in dollars, as the exchanges trade. The phone's top bar shows the reading's date and time
  ("29 Nov, 04:07"; Parth opens it days later and wants to know how old it is).
- `lib/blob.js`: Blob read/write. `config/consensus.json`: every editorial choice in words.
- Fallbacks: a source down → carry on (red dot); all down → last good reading with a "last good reading from …" note
  once it is over 3 h old and a new one fails to come (unreachable, or six asks without one); API down → each browser shows the last reading it kept (localStorage), within 1.5 s.
- Local: `npm install`, `npm run dev` (http://localhost:3000), `npm run check` (reads markets once, prints counts).

## Selection logic (config/consensus.json)
- Floors: a market needs $2,000 traded in 24 h ($500 for F1 and NBA; $300 for must-haves). Settled markets
  (>98.5% / <1.5%), side bets (pole, podium, fastest lap, handicaps, O/U), price ladders go.
- **World shows up to 10** (Parth, 29 Nov 2026: so the war and ceasefire markets fit): topic `max` 10, a low
  `extra_min_share` (the 2028 US election's lifetime money dwarfs the rest), and `rank_rest_by_score`: after the two
  pinned must-haves, wars and elections rank by money together (otherwise every small Iran question beat France).
  "Trump out as president" is excluded (US domestic politics).
- **Exclusions:** US domestic politics (incl. Trump approval/RCP; Polymarket markets tagged Politics/Trump without a
  World/Geopolitics/foreign-election tag, `exclude.us_politics`, added 28 Sep 2026 after an ActBlue market got through;
  Kalshi files foreign politics under Politics too, so Kalshi relies on words like "actblue"). **US markets that move
  the world are kept** (Parth, 28 Sep 2026): `exclude.world_us` patterns skip every exclusion: who wins the presidential
  election (not nominees, primaries, states, parties), Fed rate decisions and cuts (they sit in Money), tariffs, oil and
  fuel exports. Congress, governors, approval, what Trump says or does, Fed chair picks stay out. Also out: Fed politics other than rate decisions, American sports, weather, esports,
  post/tweet counts, **crypto entirely** (Parth asked to remove Bitcoin), **women's sport entirely** (Parth, 29 Sep
  2026: "I don't want women sports anywhere, especially if you don't mention that it's women sports"; a Women's
  Champions League match showed as "AS Roma v FC Barcelona"). `exclude.women` reads the title, tags, address and
  description, since titles often don't say it (Polymarket puts it in a tag/series/description; WTA matches are just two
  names, caught by their `/wta-` address; Kalshi by its code, e.g. KXWTA…, KXNWSL…, KX…WOMEN…; careful: KXWOMHOCKEY is
  Winter Olympics *Men's* hockey and is kept). WTA, Sabalenka, Swiatek and Gauff left the tennis words.
- **Follows:** Real Madrid, Verstappen, Alcaraz, Djokovic, India, Warriors. **Barcelona is followed as a rival
  (a hatewatch), not a team he supports.**
- Subjects (areas): Sport (F1, football, cricket, tennis, NBA) · Tech (AI & tech) · Money (India first; no crypto) ·
  World & India · Screen & culture (film, series & streaming, celebrities; Indian items preferred) · Miscellaneous.
- Per subject: **must-haves** (`must` regex, at most 2 per rule, marked ★) → follows → `prefer` → rest by score
  (0.6 × today's trade + 0.4 × lifetime/30). **3 to 9** shown dynamically; first 3 as cards, rest as one-line rows.
- Must-haves include: next F1 race winner, Drivers' title, Verstappen; anything Madrid, La Liga/UCL champion,
  Ballon d'Or, Clásico; India/Kohli cricket; Alcaraz, Djokovic; Warriors; best-AI-model question; RBI, Sensex/Nifty,
  rupee, Indian inflation/GDP; wars moving oil (Iran, Hormuz, Israel, Ukraine…).
- A settled recurring question hands over to its next round (September's best AI model at 99% → October's).
- Duplicates across sites merge into one card ("also: Kalshi 61%").
- **Coming up** (sports only): matches within 7 days with a followed side or a name on the topic's `notable` list.
  A match stays while it is being played: 3 h after its start, a Test match 120 h (config `fixture_playing_hours*`;
  Parth, 29 Nov 2026: "nothing about India cricket??" while New Zealand v India was on, dropped 3 h after it began).
- A follow is matched as a whole word or its "-n" form (India, Indian), never inside another name: "Indiana" made
  the NBA Central Division a "followed" market and pushed out the MVP and West champion (29 Nov 2026).
  NBA also has `keep_similar` (East and West champions looked like one question) and `extra_min_share` 0.03 (the
  champion trades so much that 20% of it cut everything else).
- **TIME Person of the Year is kept** (Parth, 29 Nov 2026, from /hidden); it was an excluded word. Titles with a
  possessive ("Time's") now match their twin on the other exchange.
- **Tide board (top 7), in this order, each with fallbacks:** Best AI model · Real Madrid · Football · Formula 1 ·
  Cricket · World · Most traded. **Label = what the market is (La Liga, Champions League…), never why it was picked.**
  The gauge shows the **real leader** (Barcelona 80%); the followed side's chance rides on a chip (Real Madrid 18%).
  Yes/no questions are headlined by the question itself, never "Yes".
- **Currents:** moves of 4+ points in a day where the favourite's **spread ≤ 4 points** (traders agree on the price)
  and the usual floor is met; weekly/monthly rankings excluded. Parth: the amount is only a proxy for accuracy.
- **Where the money is:** the 10 busiest markets overall **by money traded today** (not lifetime; Polymarket's own pages
  show lifetime volume, which is why its $40M+ markets can look missing). Single matches, crypto and excluded subjects
  never enter, however busy.
- **New leader** (Parth, 28 Sep 2026: "Harry Kane instead of Yamal… no idea that it changed"; chose a reworded line
  plus a tag): when whoever led a day ago no longer leads, the move line reads "▲ Overtook Harry Kane (was 56%)"
  and a small "New leader" tag sits on its own line under the name on the board (like the followed
  side's chip; Parth: wrapped beside the name it "looked random"), beside the name in Currents, cards, rows and Where the
  money is. Its colour (Parth: the subject-coloured tag looked exactly like the "Real Madrid 17%" chip): a neutral
  outline in the text colour, no fill, because colours already mean things here: filled subject colour = a number
  about another contender, marigold = "New" on Andaaza, green/red = a move; a status label is none of those.
  Only when both day-ago prices are known (exchanges sometimes omit one, which would fake a change), the new
  leader is ≥1 point ahead now, contenders are names (not ranges or dates), and chances add to ≤105% (not
  pick-several questions like festival headliners).
- Cross-site merging ignores dots ("J.D. Vance" is "JD Vance"; "U.S." is "US").
- **Added / New** (Parth, 28 Sep 2026: "how long ago that prediction was added… a subtle label for new ones"; then
  "can't see it": ages were hidden past 7 days and on every market older than the feature, so almost nothing showed):
  `lib/added.js` stamps each card with when Andaaza first showed it (`ad`), copied forward reading to reading (no extra
  writes). A card is recognised by **every** address it carries (its own and its "also" markets'), so a change of the
  leading exchange never makes it new; a market that leaves is remembered 30 days (`gone`, `remember_days`). The
  record began 28 Sep 2026 (`since`); for its first 7 days (`warm_days`) only markets the exchange listed after that
  can be dated, older ones may have been here before. **No date beats a wrong one:** an unknown date shows nothing
  (Parth: "Added before 28 Sep" gave zero context), and the listing date is never used as a guess. Parth chose "Added
  as the label, Listed on hover": "Added 7 h ago" / "3 days ago" / "10 days ago" / "3 months ago", a small marigold
  "New" pill for the first 48 h. Hover: when first shown here, and "Listed on
  Polymarket 11 months ago (14 Oct 2025)" from the exchange's listing date (`cr`). On cards (foot row), rows and Where
  the money is (front of the small line, never cut off), the board (under the move line), Currents; not on Coming-up matches. Settings in config `added`.
- **Section order** (Parth, 27 Sep 2026, from the data: World trades as much as Sport and holds the war/oil must-haves,
  Tech had 5 of 10 Currents, Sport is the longest and already fills 4 of 7 board gauges): top gauges → Currents →
  Where the money is → World → Tech → Sport → Money → Screen → Misc. Area order lives in config `areas`.

## Design: the redesign (Nov 2026, live once Parth approves the preview)
Parth (Nov 2026): "mobile first, good on web… easy to navigate… see trends the way Polymarket shows it… the mobile
view is very cluttered". Two rounds of mockups: he liked only the watchlist, then picked **F, "Watchlist Pro"** (Polymarket
and Kalshi's direction, done cleanly, "no AI slop"), then **B, app tiles** for logos. "Everything except the name" could
change; **one theme only**, between light and dark ("not a lot of dark, not a lot of white").
- `public/index.html` is still one file, no framework, no build. Geist (reading) + Geist Mono (numbers), with system fonts
  as fallback. Colours are plain tokens on `:root`. Brand neel (the drop) and marigold (the अंदाज़ा seal, the New tag).
- **Navigation:** top bar (drop + Andaaza + seal, search with "/", the reading line: time, next update, a dot that is
  green / marigold "updating" / red when a source is down; hover lists the sources). Categories under it: Trending ·
  Moving · New · Most traded | each area | Matches · ★ Following. An area shows its subjects as chips. Phone: tab bar
  (Home, Moving, Search, Following). Every page has an address: `#moving`, `#sport`, `#sport/football`, `#m-<market>`
  (a hash of its address, stable across readings); the old `#currents`, `#favourites`, `#where-the-money-is` still work.
- **Rows** (8 to 10 a phone screen is the aim): app tile · question (★ for must-haves and follows) · small line (leader;
  on a wider screen also the runner-up and money today; New / New leader tags first) · the leader's week line · chance
  and today's change. Trending = the tide board's markets, then each area's top five (two or three columns on wide
  screens). Desktop's right column: Moving now and Most traded today.
- **Tiles:** a competition or commodity in the title, else the leader's mark, else a name in the question (flags and
  brand drawings only for one-word names), else the subject's icon. Brand drawings are white on the brand's colour
  (`BRAND` in index.html, keyed by the drawing's id in logos.js; light colours get an ink logo); flags fill the tile;
  crests sit on a light tile. No new logo files: logos.js already has the shapes.
- **A market's page** (opens over the list; Back returns to the same place): crumbs, tile + question, its move ("▲ 14
  pts in a day · was 43%" or "Overtook …"), Added, a legend for up to four contenders that follows the scrubber, the
  chart (1D / 1W / 1M / All from `/api/history`, scrub with mouse or finger), every contender in a table (week line,
  today, chance), the exchange and its "also" prices, more from the same subject. Manifold has no history here: the page
  says so and gives the day-ago price.
- **The big chart, refined from Kalshi's** (Parth, 29 Nov 2026, from Kalshi's IPL chart): **only the two likeliest
  contenders are drawn** (four lines were clutter; the table lists everyone, colour dots only on the two drawn); a
  team in a team sport is named by the exchange's code where Kalshi gives one ("RCB", "PBKS", "OKC"; never people's
  codes, which are cryptic); dragging fades everything right of the pointer and writes each line's code and chance
  beside its dot ("RCB 25%"); the moment is said to the hour within a week ("20 Nov, 6 am IST"), to the minute in 1H/6H.
- **One change figure** (Parth: "why the redundancy of 7 points today, twice?… X points in the last 24 hours, or 48"):
  beside the big number, the leader's change **over the range the chart shows** ("▲ 7 pts in 24 h", "▼ 3 pts in 7
  days", "since 26 Nov" when the market is younger than the range). The line under the title appears only when the
  leader changed ("▲ X overtook Y (was 19%)"). The table's column is "24 h".
- **When it closes, under the title** (Parth: "this is important information… when the decision will be taken"):
  "Closes Wed 9 Dec, US time · in 11 days". Kalshi's close is a real time (shown in IST); Polymarket's end is a nominal
  end of a US day, so it shows the US date only, never a made-up "10:29 IST".
- **The big chart is "Tape"'s** (Parth, 29 Nov 2026: "I like the big chart part of tape… copy it over cleanly"): no
  legend; each line is named where it ends (value in its colour, a short name under it: a club or person by its last
  word, anything else cut with "…"; as many labels as fit the height, highest first, laid out down then up so none
  overlap or fall off). Above it a big number: whoever leads, in their line's colour, with today's change. Dragging
  across the chart rewinds the big number and the table's chances to that moment ("As it stood at 24 Nov, 15:21 IST").
  The biggest bets in the range sit on their contender's line as faint circles sized by money (the same bets as the
  "Big bets" list). The percent scale sits inside on the left. Tape's numbered swing markers stay out (see below).
- **The palette and who gets which colour** (Parth, 29 Nov 2026, "palette yes", after comparing Polymarket, Kalshi
  and standard practice; then "at least our favourites should have a distinct colour"): Andaaza's own four, checked
  with a colour-vision validator (every pair distinct for colour-blind readers too): **neel #3f46c8 only ever for
  someone Parth follows** (config `follow` minus `follow_rivals`, so Barcelona never), on every market; **kesar #df6a12,
  firozi #0b8fb3, jamuni #a52a8c for everyone else** (`--c1…4`). The old teal was too close to the "up" green; a
  fourth colour for the rest (brown, slate, mustard) read as grey or clashed with kesar, and three are enough because
  the chart draws the two likeliest. **A colour belongs to the contender, never to its rank** (`lib/colours.js`): the
  reading gives each card's contenders a slot (`cl`), copied forward reading to reading like "Added"; a newcomer to the
  top three takes a free slot or one given up by whoever dropped out; a second favourite in one market (Alcaraz v
  Djokovic) takes an ordinary slot. Overtaking changes only emphasis: the leading line is thicker (3.2 px against 1.9)
  and the big number takes its colour. **A favourite is always drawn**, as a third line if not in the top two (India in
  its own Test match, Verstappen on a race). A match: draw kesar, a favourite side neel, other sides firozi (home) and
  jamuni (away), or their own colour (config `team_colours`, `tc` on the match) when it passes the same checks (New
  Zealand black; Australia's gold, South Africa's and Pakistan's greens and Barcelona's claret fail).
- **A contender with no trades in the chart's range** is drawn flat and dashed at its last price, with a note under the
  chart ("No trades for Germany in this range…"), never left out (Parth, 29 Nov 2026: Germany showed on 1D, not 6H/1H).
  Kalshi's bid/ask middle stands in for a price only when someone bids and the two are within 10 points (an empty book
  drew Germany at 0.5% while it traded at 33%).
- **News check:** `npm run news-check` prints the headlines kept for ten fixed questions; run it before and after any
  change to lib/news.js. Articles about Polymarket's or Kalshi's own odds and "match centre" pages are not news.
- **Colours and lines must agree** (Parth, 28 Nov 2026: Real Madrid was blue on the chart, green in the table, and the
  table's week line didn't match the chart): a contender's colour (blue, orange, teal, purple) is the same in the
  legend, the chart and the table's dot; the table has no little lines of its own (the chart is the one picture);
  **changes are written Polymarket's way** (Parth, 29 Nov 2026, after comparing with Polymarket's Breaking list): an
  arrow and the points in green or red right after the number ("79% ↗8"), no pill, nothing when it hasn't moved, points
  never "%"; **a row's little line covers the last 24 hours** (`SPARK` in lib/history.js), the same window as the
  change beside it, and is green or red by that same change (grey when flat), so line and number can never disagree;
  no wash under it (it showed as a grey block on flat lines); a little line never stretches
  a move to fill its box (at least 20 points tall, like the chart); a market opens on 1D, the same 24 hours as its row's
  line (it opened on 1W while rows showed a week). Matches carry their day-ago price on the outcome, so "today" reads `c.p ?? c.o[0].p`.
- **Short ranges and "What moved it"** (Parth, 29 Nov 2026: "a football match is 90 minutes… I can't see how the bets
  change by the minute"; and "why it moved… without LLMs, from Polymarket or Kalshi… on the page that opens, not the
  homepage"): ranges are 1H · 6H · 1D · 1W · 1M · All (1H/6H minute by minute). A match from 3 h before kick-off to 4 h
  after opens on 6H, refreshes chart, score and bets every minute while open; everything else opens on 1D. The chart
  draws to the latest trade (fresher than the reading); when it is later, the legend, table, move line and "today"
  all take the chart's last prices so numbers and lines always agree ("prices to 03:11 IST" in the facts line). A match
  keeps one order (home, draw, away) so each side keeps its colour. Under the chart: the live score card (Polymarket's
  score and minute; "Full time"; "Kicks off …"), then **Big bets**: the five largest single bets in the range
  ("$11k on Deportivo Alavés at 57%", "against" for No/sells), said plainly to show where money went, not why.
  **Numbered swing markers were tried and removed** (Parth, 29 Nov 2026: "are we able to identify why… if it's just a
  movement we're marking, it feels useless"): a mark that only says "it moved here" adds nothing the line doesn't.
  Don't bring them back without a cause to attach. Researched: the-daily-index (Rishabh Raj's site) lists news from a
  Google News RSS search (no AI in that list) and writes "Why it moved" with Gemini; Google News RSS is for personal,
  non-commercial use, and AI is out, so neither is used here. Polymarket comments exist but are mostly empty or noise.
- **A number always says whose it is** (Parth, 29 Nov 2026, of "More in AI & tech": "zero information… I don't
  understand what those percentages mean"): every list that shows a market's big number (rows, the side rails, "More
  in …") names its leader under the title ("Google", "By December 31", "Yes"). The move line names both sides: "▲
  Deportivo Alavés overtook Real Madrid CF (was 88%)"; on a market's page there is no separate "New leader" tag beside it.
- **What to watch** (Parth, 29 Nov 2026: "why don't we have the number 1? What about movies? …which movies and which
  series to watch"): a subject in Screen & culture, read before Film and Series, for the weekly Netflix charts (US and
  global, shows and movies; the four #1s are must-haves) and box-office openings; Polymarket tags `top-netflix` and
  `box-office`; floor $300; `keep_similar` (the near-duplicate filter thought "top US Netflix show" and "top global
  Netflix movie" were one question) and lower `extra_min_score` so more charts fit. **No exchange runs an India chart**
  (checked Polymarket and Kalshi); Netflix's own public Top 10 by country would be a different kind of source.
- **Match rows** say when and whose: "Today 06:30 · Thunder", with the chance once, on the right (Parth: "why the
  repetition of percentage?"). **Lists are one column, always.** Two columns from 1280 px were tried and removed the same night
  (Parth, 29 Nov 2026: "I am not able to even read the details… Do not do this"): they cut every detail line short.
- **Cricket scores from ESPN** (Parth, 29 Nov 2026: "I thought you were going to show live score here"): neither
  exchange publishes a cricket score and both settle cricket by ESPNcricinfo, so `cricketScore` in lib/market.js reads
  ESPN's public score panel (site.api.espn.com/apis/site/v2/sports/cricket/scorepanel, free, no key), matching the two
  sides' names and the start within a day. The card: "Live · Day 3 · Session 1", "356 v 163/7", "India trail by 193
  runs · 59.4 overs", "Score from ESPNcricinfo"; the row: "Draw · Live NZ 356 · IND 163/7 (59.4 ov)". ESPN down → no
  score. ESPN keeps a Test "in" progress overnight: when its description says Stumps, Lunch, Tea, Rain… the card and
  row say that word in grey, never a red "Live" (Parth, 29 Nov 2026). **Match rows put whose chance it is first**, then
  the state and score, so a phone cuts the score, never the leader. (The House of 1400 reads ESPN too, but Andaaza never calls it.)
- **Date options read whole** (Parth, 29 Nov 2026: "Before Jan 20,…" on the aliens chart, "not able to understand"):
  a chart label never cuts a date; in full where it fits ("Before Jan 20, 2029"), else month and year ("Before Jan '29",
  "By Dec 31"). A "by…?" option keeps its year unless it is this year (Anthropic's 2027/2028/2029 options all read "By
  December 31"). A question whose options are dates has no "Closes …" line (its close is only the nearest option's).
- **Flags fill their tile** (they are round artwork; drawn 1.42× and centred, so no circle-in-a-square).
- While dragging across the chart, the names at the lines' ends hide; each line is named once, in a solid pill
  beside its dot (a halo let the line show through as dots).
- **A market page's right column is never empty** (Parth, 29 Nov 2026): More in <subject> (up to 5), then Trending
  (to make about 8), then Moving now (5); each market once, never the open one.
- **Title marks** (config `title_marks`, from logos-apps, github.com/ln-dev7/logos-apps, fetched by `npm run icons`,
  never by the page): a title that names TIME Person of the Year, GTA, Rotten Tomatoes or The Voice gets that mark
  (TIME, Rockstar, Rotten Tomatoes, NBC), ahead of the leader's; a film's studio still comes first. The reading carries
  it as `tm`. Checked logos-apps for the missing studios (Universal, Lionsgate, A24), the Fed, the Oscars, the Grammys,
  IPL and Indian brands: not there.
- **Icons for what a question is about** (Parth, 29 Nov 2026: Miscellaneous's one icon fitted nothing; "could we not
  find an alien icon anywhere?"): config `title_icons`, first matching pattern wins, for tiles with no logo, flag or
  crest: alien, game (GTA, Game Awards), ship (Suez, Hormuz, straits, blockades), oil, war, rocket, bank (Fed, rates),
  receipt (tariffs), crown (leaders, presidents), trophy (awards, champions), music, ticket (box office), tv, math,
  chart. Reicon where it has the shape, else Tabler (both MIT; Reicon's ship is solid, so Tabler's), vendored by
  `npm run icons`; the reading carries it as `ik`; the tile keeps its subject's tint.
- **Every tile has colour** (Parth, 29 Nov 2026): a market with no logo shows its subject's icon on a light tint of
  the subject's colour (`SUBJ_C` in index.html: F1 red, football green, AI blue, money gold, film purple…); brand tiles
  stay solid, so a tint always means a subject, never a company. Film markets show their **studio** (config
  `studios`, patterns on the title or the leader, Screen & culture only): Disney (also Marvel, Pixar, Lucasfilm, 20th
  Century) from the logo library; Warner Bros. and Sony from Simple Icons and Marvel Studios from thesvg
  (github.com/glincker/thesvg; Parth has the developers' permission for this private use), vendored by `npm run icons`.
  Universal, Lionsgate and A24 are in neither set; thesvg's Paramount is an anniversary badge and DreamWorks is
  unreadable small, so those films keep the tinted tile. The reading carries the studio as `sd` (`st` is a match's
  start time: reusing it made film markets look like matches). Miscellaneous's icon is Reicon's Shapes (Parth: the
  sparkles "looks like a Gemini logo"), in cyan.
- **GPU rental prices are excluded** (Parth: "I don't care about the rental price of B300 or B200"): `exclude.words`
  "rental price", "gpu rental".
- **Subject icons are Reicon** (MIT, github.com/dqev/reicon; Parth linked it 29 Nov 2026): outline weight, copied into
  the page by `npm run icons` from the `reicon` dev dependency (never fetched at run time); cricket keeps Material's
  (Reicon has none). Its sister set 3Dicons was not used: its licence forbids redistribution, and 3D clip-art clashes
  with the flat brand tiles.
- **Week lines** come from one or two `/api/history?r=SPARK` requests per reading, identical for every visitor so the
  edge cache answers them; until then (or if an exchange is down) a faint dashed line.
- Kept from before: the reading's 15-minute rhythm, "updating now", the last-good-reading note only after real failure,
  this device's last copy within 1.5 s, marks repainting on a new `/marks/version.json`, Added / New, New leader,
  the footer's words, Credits.
- Dropped: Day/Night/Retro, the water gauges and waves, the lehariya header, the dictionary line, the poster (`/poster`
  now opens the same page; ask Parth before rebuilding a poster), Instrument/Bricolage fonts.
- Big monitors (2300 px and wider) draw everything 1.25× (CSS `zoom`; ignored by browsers without it).
- **Trending** (Parth, Nov 2026: "slightly more weightage to most traded"): ten markets, six fixed slots (Best AI model,
  Real Madrid, Football, Formula 1, Cricket, World) then the four most traded not already there (config
  `board.top_traded`). He likes Most traded; keep it prominent.
- **/hidden** (Parth, Nov 2026: put "Remove the noise" somewhere hidden so he can decide what to bring back): an
  unlisted page (`public/hidden.html`, noindex, linked from nowhere) showing the busiest 40 of each kind the last
  reading left out, with the rule in words: excluded by rule, below a subject's cut, too little money, settled or side
  bets. The reading saves this as `hidden` (about 35 KB) with the same Blob write, so no extra writes;
  `/api/consensus` strips it, and only `/api/consensus?view=hidden` returns it. `why()` in lib/consensus.js gives the
  reason; `classify()` is unchanged in what it decides.

## Earlier design: water gauges (Sep to Nov 2026, replaced by the redesign; kept for the decisions behind it)
- **Water is the theme.** Numbers are drawn twice and masked by the waterline: subject colour above, white below
  (the "Oklahoma City 22%" look Parth loves). Board numbers all sit bottom-left. Names never cross the waterline
  (≥50%: name at the foot, under water; <50%: at the head).
- **Waves read the data:** calm (long swell) under 2 pts moved today, normal, choppy (short, fast) from 8 pts; each
  gauge has its own phase. The water **breathes continuously** (bob ±0.5/1/2 pts by sea state) because Parth keeps
  the page open all day; it rises on first load and flows old→new on each reading. Registered CSS props (`@property
  --pv`, `--bob`); off for reduced motion. The wave is long and gentle (72 px) so split digits stay legible.
- Yesterday's level: dashed mark (full width on the board with "was X%" when ≥35%; a notch on small gauges).
- **Colour:** OKLCH tonal palettes on one hue wheel (every subject equally bold): F1 red, tennis clay, India saffron,
  money gold, football green, cricket teal, AI blue, world navy, NBA violet, film purple, celebs pink, streaming
  raspberry. Brand **neel (indigo)** + **marigold** accent. Neutral ground; near-black Night.
- **Three looks** (button cycles, names the next): **Day, Night, Retro** (old printed tide almanac: aged paper,
  printer's inks, halftone water, double rules, Libre Caslon Text + IBM Plex Mono; Retro fonts load only when chosen;
  Retro ignores the OS dark setting).
- **Type:** Instrument Sans (reading) + Instrument Serif italic (name, titles). **Big numbers** (board and card gauges,
  Currents, rows, Where the money is, poster lists, the clock) are **Bricolage Grotesque**, narrowed (`wdth` 75), via
  `--fig` (Parth chose it 29 Sep 2026 from six shown on his real board: Anek Latin, Big Shoulders, Bricolage, Fraunces,
  Martian Mono, Unbounded; "relevant, slightly unique"). Falls back to Instrument Sans; Retro keeps IBM Plex Mono.
  Parth rejected Roboto Flex/Bodoni as not modern enough. Same day he saw 22 more on his board and kept Bricolage
  ("keep as it is"): Google Sans Flex (rounded, sharp, narrow), Google Sans, Google Sans Code, Roboto Serif, Noto
  Sans/Serif Display, Mona Sans, Science Gothic, Funnel Display, Special Gothic, Tektur, Mozilla Headline, TikTok
  Sans, Pathway Extreme, Kripa, Phudu, Asap Sharp, Stack Sans Notch, Zalando Sans. Don't re-offer these unasked. Tiro Devanagari Hindi and Noto Nastaliq Urdu are loaded for
  their few letters only.
- **Header:** the gauge-drop logo inside the name (sized in the name's ems, centred on it, measured 0.000em) ·
  **Andaaza** · marigold seal **अंदाज़ा** (centred on the x-height middle, measured) · one dictionary line (🔊 speaks
  it with the device voice, /ən·daː·zaː/, noun · Hindi, Urdu, اندازہ, "an estimate, a guess, a rough calculation.")
  · hero **"Watch the world change its mind."** Each form of the word appears **once** (Parth disliked repetition).
  Background: faint **lehariya** (Rajasthani wave tie-dye; lehar = wave) in neel/marigold, fading at the edges.
  Reading panel: IST clock, "Markets read at … · next update …", source dots.
- **Logos** (Parth, 27 Sep 2026: "icons/vectors/logos for important things… survive without Claude… all themes";
  then "make it look better, not cluttered"): brand marks in the text colour (AI labs, F1 makers, SpaceX, Nvidia,
  streaming, fintech), club crests in colour (Night uses ESPN's dark versions), faces for drivers and tennis players
  (else the flag they play under), round flags for countries, Polymarket/Kalshi/Manifold marks in the reading panel and
  "also" links (not in the card meta: it truncated "$136k today"), competition marks on board labels, and on a card
  title only when its label doesn't already say it (Champions League under Football, oil under Money; not F1 under
  Formula 1). Letter badges (RM, FCB) were tried and dropped as clutter. In small gauges the mark sits on its own line
  above the name. Retro tones pictures toward sepia (faces greyscale). Parth pushed back on "no free source" for Grand
  Slams and personal logos ("did we try our best?"): they came from the owners' own sites and Wikipedia (`own` in
  config/logos.json): Wimbledon, Roland-Garros, AO, US Open (its ball only), IPL (its batsman only), LaLiga (ESPN),
  ATP. ESPN's Champions League/Premier League/World Cup logos were unreadable small: the line marks stay.
  **Personal logos only when famous on their own** (Parth: "only if the logo is more famous than a certain threshold";
  rule chosen: the logo has its own Wikipedia article, like Jumpman or CR7). Verstappen's MV, Alcaraz's CA and
  Djokovic's ND don't, so they are kept in config/logos.json with `famous: false` and faces show; Hamilton's mark was
  unreadable at text size anyway.
  **Faces** (Parth: "cropped well… centred… photos from 2025 or 2026, not before"): ESPN if updated since 2025 (F1:
  Apr 2026), else Wikipedia's lead photo taken since 2025, else the newest Commons "(cropped)" portrait, else any
  Commons photo with exactly one clear face at ≥22% of the short side (spectators behind Albon and Fonseca measured
  15–19%, real close-ups 24%+). `scripts/faces.mjs` (pico, MIT) finds the face; it must be the largest
  clear face and ≥14% of the photo (a first run picked spectators' faces for Alcaraz, Zverev, Fonseca, Albon). 96px
  JPEG centred on the face. No such photo: the flag (Indian cricketers have none on Commons since 2025).
  Credits on /credits (public/credits.html), linked from the footer.
  **Faces off for now** (Parth, 28 Sep 2026: "remove all personalities/human faces from the live website; only flags and
  logos"): config `marks.faces: false`; `npm run marks` then maps every person to the flag they play under and copies
  no photos (the library keeps them). Set true and rerun to bring faces back. Footer link now reads "Credits".
  **The library** (Parth, 27 Sep 2026: "understandable and accessible by my other repos… names others can reference…
  not an unlimited file"): everything moved to thefirstparth/marks (public, served by jsDelivr, but every site copies
  it). Coverage is decided in advance, not by today's page: people mined from Polymarket (since Jun 2024) and Kalshi
  history + F1 grid + ATP/WTA top 150, checked on Wikidata; every country; ~30 football leagues + NBA; IPL and small F1
  teams. **Limits** (config/sources.json there): clubs ≤900, people ≤1,200, faces ≤300 (key people first; others show
  flags), library ≤40 MB, daily run ≤30 new + ≤30 rechecks; rechecks: crests 180 d, logos/faces 1 yr.
  **Daily routine**: Claude (Sonnet) at 07:50 IST, fresh session: `npm run missing` (names Andaaza shows without a
  mark) → `npm run build` → looks at new faces (wrong → `no_face`) → commits marks → `npm run marks` here → pushes only
  public/logos.js, public/marks/**, public/credits.html to main (anything else → PR). Optional upkeep: if it stops,
  nothing breaks. House of 1400 gets only a guide in the library (guides/house-of-1400.md); never edited from here.
- Area titles carry Hindi seals: खेल, टेक, पैसा, दुनिया, परदा, फुटकर.
- A glass top bar (logo + area filters) appears **once the header's buttons have scrolled out of view** (was: after the
  tide board; changed 26 Sep 2026 so the buttons are reachable on the board). Poster and the look
  button (Day/Night/Retro) sit **top right of the header, above the clock**, and again at the right end of the top bar
  (icons only on a phone). Parth moved them from the floating bottom-right capsule (26 Sep 2026): it hid market data.
- **Footer:** "Made with ♥ in India" (madewithloveinindia.org) · aside **"Ideas by Parth. Typing by
  Claude. Complaints to Parth."** (Claude mark, muted, orange on hover; Parth's tone: stark, sarcastic, funny, but
  the ideas are his; never imply Claude did everything) · "Prices from Polymarket, Kalshi and Manifold. Andaaza reads
  them; it takes no bets." · "Built by Parth Bhatia" (name links to bhatia.page/projects/andaaza; Parth, 6 Oct 2026,
  moved his name here from the "Made with ♥" line so it appears once) · Instagram button first (filled, gradient), LinkedIn quieter.
- **Poster** (`/poster` or the button): tide board + Currents + Coming up + Where the money is on one screen; always
  spans the full width and is scaled so its height fills the screen (laptop, 2560×1440 BenQ GW2790Q, ultra-wide);
  on a monitor on its side the three lists stack; stacks and scrolls on phone and tablet.
- **Width (Parth, 26 Sep 2026: "fix this once and for all")**: no max-width. The page always fills the screen's width
  with margins `--gut` = clamp(16px, 3vw, 64px) (one variable; the Currents bleed uses it too), and is scaled
  smoothly with width by `fitMonitor` (1× to 1920px, 1.33× at 2560, max 1.5×). QA widths: 1280, 1470, 1728, 1920,
  2560, 3440 ultra-wide, 1440×2560 portrait, 820 tablet, 390 phone: board uses 92–94% of the width everywhere.
- Section names chosen: Currents, Coming up, Where the money is, Miscellaneous, How this works (includes the water
  explanation). The top gauges have no title.
- **Sections as pages (Parth, 26 Sep 2026: "not an endless PDF")**: every section is a tinted band ruled off from the
  next (double rule in Retro). The top bar's chips are pages: Everything · ★ Favourites · Currents · each subject ·
  Where the money is; each has an address (#sport, #favourites, #currents, #where-the-money-is), back works. Showing
  Everything, the top bar outlines the section being read (scroll spy) and scrolls the chip into view; the row fades at
  its edges when it scrolls. **Favourites** = every must-have (★) plus every market about someone followed (`f` flag).
- **Say each thing once** (Parth's design audit, 1 Oct 2026: "redundancies… consistent"): a section heading is the
  title + Hindi seal, with any description as a grey line under it (no counts). A subject heading ("Formula 1 · 3
  markets") only where an area has several subjects. Cards and matches inside their subject don't repeat its name (cards
  elsewhere, Favourites and Currents, keep it); matches show their competition when the exchange gives one. ★ sits before
  the title everywhere (cards, rows, matches). On Everything, subject sections skip markets and matches already on the
  tide board; each subject's own page shows all of them.
- **One system** (same audit): small text in four sizes only: labels 11px (uppercase, letter-spacing .12em),
  details 12.5, body 13.5, small titles 14.5. Corners: 24px for cards, gauges, Currents and matches; 14px for one-line
  rows; pills round. Moves in two forms: long on cards and the board ("▲ 3 pts in a day · was 59%"), short on rows,
  Where the money is and the poster ("▲ 3 pts", the window only when not a day: "▲ 18 pts this week"); never italic.
  A subject's wide card has its own row and the rest share the next row equally (no empty column); a card alone in its
  row is drawn wide. "By …?" questions list their nearer dates like other contenders (lighter dot). On a phone the
  exchange's mark replaces its name in card and row details (the name stays if marks haven't loaded); row details wrap
  to two lines rather than cut off. Instrument Serif italic stays on the 1–10 ranks (Parth kept it, item 10).
- **Board aligned** (Parth, 27 Sep 2026): each gauge's parts (label, gauge, text) sit on shared rows (CSS subgrid), so
  every gauge's text starts on the same line as the others. Without subgrid: the stacked layout.
  The move line ("▲ 1 pt in a day") stays in the text block right under the subtitle (8px): putting it on a shared
  row too left gaps under short columns (Parth caught it).

## Notes: removed (1 Oct 2026)
Gemini-written notes ("why it moved", "why it leads", "why they are favoured", from Tavily news, `lib/why.js`) and the
floating Notes button ran 26 Sep to 1 Oct 2026. Parth: "I don't think it is helpful. It is not working out." Everything
was removed: the code, the `why` config, the Gemini icon, the button, the panels. Along the way notes got leaders wrong
hours after a change, took numbers from Instagram posts and stale blogs, and needed ever more checks. Don't bring AI notes
back unasked. Kept from that work: a card's move line still reports the bigger week or thirty-day move ("▲ 18 pts this
week"), now set by `moveOf` in lib/consensus.js (config `moves`). The keys `GEMINI_API_KEY`, `TAVILY_API_KEY`,
`NEWSDATA_API_KEY` may still sit in Vercel unused; Parth can delete them. Rejected before as news sources, for the record:
Gemini's own Google Search (not free; terms forbid storing or showing its answers), Google News RSS (personal use only),
GDELT, The Guardian, Grok, Brave, Linkup.

## Mistakes already made (don't repeat)
- "This is the last good reading… the markets are not answering" showed every time Parth came back after a quiet spell
  (1 Oct 2026): it was shown for any reading over 3 h old, but readings are taken only while someone looks, so after a
  night the first visit always gets an old one for the few seconds a new one takes. Now it shows only when something
  failed: the server can't be reached, or six asks in a row (two minutes) still found the new reading on its way (asks
  are counted, not minutes, so a background tab or sleeping laptop never counts). The first re-ask comes after 10 s.
- Kalshi cards linked to the series page (kalshi.com/markets/kxatp: every ATP tournament at one address) until 1 Oct
  2026; each now links to its event (`/markets/{series}/{slug}/{event}`; Kalshi reads only the event code). `lib/added.js`
  carried each card's date over from its old address for the one change-over reading.
- Twins missed: "Fed Decision in October?" (Polymarket) and "Fed decision in Oct 2026?" (Kalshi) showed as #1 and #2 in
  Where the money is. Months are now read in full ("Oct" = "October"), and outcomes named differently ("No change",
  "Fed maintains rate") count as the same leader when both settle within 2 days and the leader is priced within 5 pts.
- A EuroLeague basketball game ("Olimpia Milano v Real Madrid") took the Real Madrid gauge under "Football" (13 Oct
  2026): club names are shared across sports. A subject's `not` pattern (config; Football's names basketball, EuroLeague,
  ACB…) is read on the title, tags and address, and a sports market left with no subject stays off.
- Board labels were cut to one line ("UNITED STATES GRAND…", 13 Oct 2026): they now wrap to two lines, sitting at the
  foot of their shared row so gauges stay level.
- Text under a big number inherits its tight spacing and narrow width (Retro showed "Nochange"): reset both on it.
- Kalshi markets vanished at random (Parth, 29 Sep 2026: the Bahrain GP winner, a must-have, was shown, then gone for an
  hour): Kalshi turns away 1–4 of the ~44 re-price requests each reading (429), and a turned-away request counted as
  "no markets". Now each request is retried (0.5/1/2 s), an event's markets always share one request (never half an
  event, which would show a wrong leader), and a full read cut short keeps the last index's other events.
- F1 Drivers' Champion showed "New · Added 3 h ago" for days: Kalshi out-traded Polymarket, the card's lead (and its
  address) switched, and a card known only by its lead address looked new; markets rotating in (Currents, near a
  floor) looked new too because the record was hours old. Now: every address counts, 7-day warm-up, 30-day memory.
- A finished race stayed on the board: Kalshi keeps race markets open a week (Russell 98%, under the 98.5% cut).
  Now `decided` (config): a leader ≥95% on a question past its due date gives way (Parth: only past, not upcoming).
- The page was capped at 1280px, zoomed only from 2100px: every laptop and 1080p screen between had wide empty margins.
- Container query units (`cqh`) for the water: Safari showed 17% as full. Use percentages only.
- Board label named the reason ("Real Madrid") above Barcelona's 80%: labels name the market.
- `next update` kept moving to "now + 1 min"; fixed to reading time + 15 min / "updating now".
- A later `.staff{transition}` rule silently overrode the level transition: check computed styles, not just CSS.
- Aligning seals/logo by the text box (not by font metrics) looked off at some sizes: always measure.
- On Vercel, a real file (index.html) wins over vercel.json rewrites; host-based routing needed middleware (moot now).

## Open items / ideas not done
- A real domain (andaaza.in, ~₹700–1,000/yr): add in Vercel → Domains; nothing in code changes.
- India-specific markets are thin on these exchanges; the preference exists but often has little to promote.
- Test once on a real iPhone/Safari after big visual changes (only Chromium is available in the Claude sandbox).

## Working with Parth
- Replies are often voice-dictated (Wispr Flow): numbered option lists help him answer quickly ("1 keep, 4 change").
- Give options with a recommendation; he decides names, copy and taste. Explain trade-offs plainly.
- Keep commits small, with clear messages; he prefers seeing it live and verified. The House of 1400 has its own
  scheduled daily runs; never touch that repo from Andaaza work.
