// Optional refresh for the offline GitHub chart. Run with Node 20+.
import { writeFile } from "node:fs/promises";
const username = "Conk999";
const response = await fetch("https://github.com/users/" + username + "/contributions");
if (!response.ok) throw Error("GitHub: " + response.status);
const html = await response.text();
const counts = new Map();
for (const [, id, count] of html.matchAll(/<tool-tip [^>]*for="(contribution-day-component-[^"]+)"[^>]*>(No|[\d,]+) contributions? on /g)) {
  counts.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
}
const days = {};
for (const [cell] of html.matchAll(/<td [^>]*data-date="[^"]+"[^>]*>/g)) {
  const key = cell.match(/id="([^"]+)"/)?.[1];
  const date = cell.match(/data-date="([\d-]+)"/)?.[1];
  if (date && counts.has(key)) days[date] = counts.get(key);
}
const dates = Object.keys(days).sort();
if (dates.length < 365) throw Error("Kalender GitHub tidak lengkap. Data lama dipertahankan.");
const snapshot = {
  username,
  start: dates[0],
  end: dates.at(-1),
  contributions: Object.fromEntries(dates.filter(d => days[d]).map(d => [d, days[d]]))
};
await writeFile(new URL("./github.js", import.meta.url), "const github = " + JSON.stringify(snapshot, null, 2) + ";\n");
