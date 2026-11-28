// The dollar in rupees, so the page can show money in INR (Parth, 29 Nov 2026). The exchanges trade in US dollars;
// the page converts with this one rate, read with each reading and saved in it (no extra Blob writes).
//   1. The European Central Bank's daily reference rate, through Frankfurter (free, no key): it changes once a
//      working day, so it is asked at most every six hours and carried forward in between.
//   2. If Frankfurter doesn't answer: open.er-api.com (free, no key, also daily).
//   3. If neither answers: the last rate kept in the reading, however old (its date travels with it).
//   4. If there has never been one: config money.usd_inr, a plain number anyone can update by hand.
// The page always says which date its rate is from; with no rate at all it shows dollars.
const ASK_EVERY = 6 * 36e5;
const sane = x => (Number.isFinite(x) && x > 20 && x < 500 ? Math.round(x * 100) / 100 : null);

async function frankfurter() {
  const r = await fetch("https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR", { signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error(`${r.status}`);
  const j = await r.json(), inr = sane(j?.rates?.INR);
  if (!inr) throw new Error("no rate");
  return { inr, on: j.date, src: "ECB via Frankfurter" };
}
async function erApi() {
  const r = await fetch("https://open.er-api.com/v6/latest/USD", { signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error(`${r.status}`);
  const j = await r.json(), inr = sane(j?.rates?.INR);
  if (!inr) throw new Error("no rate");
  return { inr, on: new Date((j.time_last_update_unix || 0) * 1000 || Date.now()).toISOString().slice(0, 10), src: "ExchangeRate-API" };
}

// prev: the rate carried in the last reading ({ inr, on, src, at }); fallback: config money.usd_inr.
export async function usdInr(prev, fallback) {
  if (prev?.inr && prev.at && Date.now() - Date.parse(prev.at) < ASK_EVERY) return prev;
  for (const f of [frankfurter, erApi]) {
    try { return { ...(await f()), at: new Date().toISOString() }; } catch {}
  }
  if (prev?.inr) return prev;
  const inr = sane(Number(fallback));
  return inr ? { inr, on: null, src: "config", at: null } : null;
}
