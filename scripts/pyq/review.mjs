// Prints a parsed paper compactly for manual review: number, key, question, options (* = keyed answer).
// Usage: node review.mjs <parsed.json> [from] [to]
import { readFileSync } from "node:fs";

const [, , file, from = 1, to = 100] = process.argv;
for (const q of JSON.parse(readFileSync(file, "utf8"))) {
  if (q.n < +from || q.n > +to) continue;
  if (q.error) {
    console.log(`Q${q.n} !! ${q.error}${q.raw ? `\n   raw: ${q.raw.replace(/\n/g, " / ").slice(0, 400)}` : ""}`);
    continue;
  }
  const opts = q.options.map((o, i) => `${"ABCD"[i] === q.key ? "*" : " "}${"ABCD"[i]}) ${o}`).join("  ");
  console.log(`Q${q.n} [${q.key}] ${q.question.replace(/\n/g, " / ")}\n   ${opts}`);
}
