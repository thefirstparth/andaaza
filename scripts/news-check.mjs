// A quick look at the headlines lib/news.js keeps for a fixed set of questions, so a change to its rules can be
// checked by eye before it ships (and anyone can see the rules still work). No AI: run it and read the list.
//   npm run news-check
// A good result names the question's subject and its leader, like "George Russell secures pole position for the
// Qatar Grand Prix". Nothing is better than something off topic.
import { headlines } from "../lib/news.js";
const QUESTIONS = [
  ["Qatar Grand Prix: Driver Winner", "George Russell"],
  ["Fed Decision in December?", "25 bps increase"],
  ["LALIGA: 2027 Champion", "Barcelona"],
  ["Which company has best AI model end of 2026?", "Google"],
  ["Prime Minister of Israel after the next election?", "Gadi Eizenkot"],
  ["Test Match: New Zealand vs India", "New Zealand"],
  ["Thunder vs. Bucks", "Thunder"],
  ["Largest Company end of December 2026?", "Apple"],
  ["Will the U.S. invade Iran before 2027?", ""],
  ["2027 IPL Champion (2027 Season)", "Royal Challengers Bengaluru"],
];
for (const [q, l] of QUESTIONS) {
  const h = await headlines(q, l).catch(e => [{ t: `(Google News didn't answer: ${e.message})`, src: "" }]);
  console.log(`\n${q}${l ? `  [leader: ${l}]` : ""}`);
  console.log(h.length ? h.map(x => `  - ${x.t}${x.src ? ` (${x.src})` : ""}`).join("\n") : "  (no headline kept)");
}
