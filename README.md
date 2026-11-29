# Andaaza (अंदाज़ा)

Watch the world change its mind.

Built by Parth Bhatia (https://bhatia.page).

## For whoever looks after it next

Andaaza, at https://getandaaza.vercel.app, shows what Polymarket, Kalshi and Manifold think about the things Parth
follows, as a clean list with each market's week line, and a chart for each. It is a site of its own: its own repository and Vercel project, and no schedule. It calls no AI.
It keeps running as long as the Vercel project, its Blob store and at least one of the
three sources exist. (It began inside The House of 1400 as "Pulse", then "Consensus"; the history came with it.)

## How it runs
- `public/index.html`: the whole page (HTML, CSS, JS in one file). No framework and no build step: Vercel serves
  `public/` as it is. Charts and week lines come from `/api/history`; brand colours for the logo tiles are the
  `BRAND` table in the page.
- `api/consensus.js`: the page's main data call. Serves the newest reading at once (memory, then Blob), reads the
  markets again in the background when the reading is over fifteen minutes old.
- `api/history.js` + `lib/history.js`: price history for charts, read from Polymarket's and Kalshi's public APIs only
  when asked (`/api/history?h=<keys>&r=1D|1W|1M|ALL|SPARK`) and cached at the edge for 10 to 60 minutes. Each contender
  in a reading carries its key (`h`). Nothing is stored; if an exchange is down its charts are empty, nothing else.
- `lib/consensus.js`: reads the three sources, sorts markets into subjects, picks and ranks them.
- `config/consensus.json`: every choice in words: subjects and their keywords, must-haves, follows, exclusions,
  minimums, the tide board. Most changes are edits here, not code.

## What happens when something breaks
| What fails | What the page does |
|---|---|
| One or two sources | Carries on with the others; a red dot marks the missing one. |
| All three sources | Keeps serving the last good reading, with a note saying how old it is. |
| Kalshi's full read | Keeps re-pricing the last list of Kalshi markets, tries a full read again an hour later. |
| Blob storage (gone, full, failing) | Works from memory and the edge cache; first visits after a quiet spell are slower (3 to 5 s). |
| The whole API | Each browser shows the last reading it saw, straight away, with its age. |
| Google Fonts | Falls back to system fonts; the layout holds. |

## Free-tier budget (Vercel Hobby)
- Storage: the Vercel Blob store `andaaza-readings` (Mumbai, private), connected to the `getandaaza` project (Storage tab). Without it the page still works, from memory.
- Blob writes: a reading is taken and saved at most every 15 minutes while someone is looking, and every 30 minutes by
  GitHub's scheduler (`.github/workflows/refresh.yml`, calling `/api/consensus?refresh=1`) when nobody is; Kalshi's list
  at most every 6 hours. To stop the background refresh, delete that file or disable the workflow in the repo's Actions
  tab; the site keeps working from visits. It uses about 1,440 of the private repo's 2,000 free GitHub minutes a month. Normal use stays well inside the free allowance; a screen showing it round the clock all month
  would need about 2,900, and if the allowance runs out readings carry on from memory. Reads happen only when memory
  has nothing fresh.
- Function time: a reading takes about 4 s (a full Kalshi read, every 6 hours, about 45 s; the limit is 60 s).

## Notes (removed)
Gemini-written notes ("why it moved", "why it leads") ran from 26 Sep to 1 Oct 2026 and were removed: Parth found them
not helpful. If the keys `GEMINI_API_KEY`, `TAVILY_API_KEY` or `NEWSDATA_API_KEY` are still in Vercel, nothing reads
them; they can be deleted.

## "New" and "Added … ago"
Each market remembers when Andaaza first showed it (inside the saved reading, `ad` on each card). Every card shows
"Added 3 days ago", with a small "New" for the first 48 hours. When the date isn't known for certain (markets that
were on the page before 28 Sep 2026, when dates started being kept), it shows nothing rather than a guess. A market
is recognised by all its exchange addresses, and remembered for 30 days after it leaves, so it is never "new" twice.
Hovering shows when the exchange listed the market. Change the hours in
`config/consensus.json` → `added`. Nothing depends on it: a reading without dates simply shows no labels.

## Fixing things by hand
- A subject shows the wrong things: edit its `words`, `must` or `prefer` in `config/consensus.json`.
- A source changed its API: its reader is one function in `lib/consensus.js` (`polymarket`, `kalshiScan` and
  `kalshiReprice`, `manifold`). To switch a source off, make its function return `[]`.
- "What moved it" missing on a market's page: it comes from `/api/market` (lib/market.js), which reads the exchange's
  live score and biggest trades. If the exchange changed its API, that one file is where to look; the rest of the page
  works without it.
- Headlines on a market's page ("In the news") come from Google News's RSS search via `/api/news` (lib/news.js). If
  they stop, the rest of the page is unaffected; the rules that keep only relevant headlines are at the top of that file.
- Amounts in rupees: the rate comes with each reading (`lib/fx.js`: the ECB's daily rate via Frankfurter, else
  open.er-api.com, else the last one kept). If both services stop for good, the page keeps the last rate; set
  `money.usd_inr` in `config/consensus.json` to a current rate if you ever start from nothing. The ₹/$ button switches.
- Changing the headline rules in `lib/news.js`: run `npm run news-check` before and after; it prints what is kept for ten fixed questions (the Qatar GP should show news like "George Russell secures pole position…"). Nothing beats something off topic.
- Wondering why a market isn't shown: open `/hidden` (unlisted). It lists the busiest markets the last reading
  left out and the rule that dropped each.
- Charts empty for one exchange: its history reader is one function in `lib/history.js` (`polymarket`, `kalshi`).
- Polymarket renamed a tag: update the topic's `pm_tags`; the busiest 400 are read regardless.
- Check it locally: `npm install`, then `npm run dev` and open http://localhost:3000. Data only: `npm run check`.
- Icons are vendored into the page: edit the list in `scripts/icons.mjs`, then `npm run icons` (subject icons come from
  the `reicon` dev dependency, MIT; the rest from Iconify).
- Logos, flags, crests and faces come from the shared library **github.com/thefirstparth/marks** (its README explains
  names, sources, licences and where gathering stops). `npm run marks` copies what the page needs into `public/marks/`
  and writes `public/logos.js`; the page never calls the library, so it works if the library disappears. A daily
  routine (07:50 IST) adds marks for names Andaaza shows without one and refreshes Andaaza's copy; an open page swaps
  in new marks by itself (`/marks/version.json`). To add a mark by hand: add it in the library, `npm run build` there,
  then `npm run marks` here. Photo credits: /credits.
- A domain of its own (say andaaza.in): add it in the Vercel project's Settings → Domains; nothing in the code changes.
- Old addresses on house14.vercel.app (`/andaaza`, `/consensus`, `/pulse`, `/markets`) and andaaza-live.vercel.app
  redirect here; those redirects live in The House of 1400's vercel.json.
