// Turns a parsed paper (parse.mjs output) into a question module for the app.
// Usage: node build.mjs <parsed.json> <config.json> <out.js>
import { readFileSync, writeFileSync } from "node:fs";

const [, , parsedFile, configFile, outFile] = process.argv;
const qs = JSON.parse(readFileSync(parsedFile, "utf8"));
const cfg = JSON.parse(readFileSync(configFile, "utf8"));

const ML = /[ഀ-ൿ]/;
const HI = /[\u0900-\u097F]/; // Devanagari (HSA Hindi)
const AR = /[\u0600-\u06FF]/; // Arabic (HSA Arabic)
// Devanagari text is Hindi unless the config sets devanagariLang (HSA Sanskrit: "sa").
// config "replace": [["⟨†⟩", "പ്ല"], …] = glyphs convert.mjs could not map, fixed for the whole paper
const replaceAll = (s) => (cfg.replace ?? []).reduce((t, [from, to]) => t.split(from).join(to), s);
// A run of em dashes is either the rule above "SPACE FOR ROUGH WORK" / a page footer (drop it and the rest) or a
// fill-in blank inside the question ("————— are called guide keys."), which becomes "_____".
const dashRule = (s) =>
  s.replace(/—{3,}([\s\S]*)$/, (m, rest) =>
    !rest.trim() || /ROUGH WORK/i.test(rest) || /^\s*[A\d\s\-–\/M]{0,24}$/.test(rest) ? "" : "_____" + dashRule(rest));
const tidy = (s) =>
  dashRule(replaceAll(s))
    .replace(/\s*-\s*o\s*0\s*o\s*-.*$/s, "")
    .replace(/\s*SPACE FOR ROUGH WORK.*$/is, "")
    .replace(/\s*\d*\s*A?\s*\d{2,3}\/20\d\d\s*-\s*M\s*[AM]?\s*$/, "") // "036/2023-M A", "38/2023-M M"
    .replace(/\s*A\s*-\d+-\s*\d{2,3}\/\d{2}\s*[–-]\s*M\b/g, "") // page footer "A -4- 04/23 – M"
    .replace(/\s*(?:\d{2,3}\/20\d\d-M\s*)+A\d{1,2}\s*$/, "") // page footer "62/2019-M A4"
    .replace(/\s*\d{2,3}\/\d{2}(?:-M)?\s*A\s*-\d+-.*$/s, "") // page footer "036/23-M A -4-" or "05/25 A -4-"
    .replace(/\s*\d{2,3}\/\d{2}(?:\s*[–-]\s*M)?\s+a\s*-\d+-.*$/s, "") // page footer "47/24 a -7-", "71/24 – M a -11-"
    .replace(/\s+A\s*-\d+-\s*$/, "") // page footer "A -4-"
    .replace(/്്/g, "്")
    .replace(/yQ/g, "ങ്")
    .replace(/` ?(?=\d)/g, "₹")
    .replace(/([ഀ-ൿ])-+\s*(?=[ഀ-ൿ])/g, "$1") // typesetting hyphens inside words
    .replace(/^-\s*/, "")
    .replace(/""(.+?)''/g, "“$1”")
    .replace(/"([^"'\n]+)'/g, "‘$1’")
    .replace(/‘([^'’\n]+)'/g, "‘$1’")
    .replace(/\s+’/g, "’")
    .replace(/[ \t]{2,}/g, " ")
    .trim();

// config "joins": ["ലംഘി|ക്കുന്നതും", …] = words split across a line break, joined without a space
const joins = new Set(cfg.joins ?? []);
// keep list items on their own lines, join wrapped lines
const joinLines = (q) => {
  const out = [];
  for (const raw of q.split("\n")) {
    const l = raw.trim();
    if (!l) continue;
    const newItem =
      /^(\(|\[|പ്രസ്താവന|ലിസ്റ്റ്|I II|വസ്തുതകൾ|തത്വം|കാരണം)/.test(l) ||
      /^([ivx]+|[IVX]+|\d{1,2}|[a-d])[.)]\s/.test(l); // "i) …", "II. …", "1. …", "a) …"
    if (out.length && !newItem) {
      const split = joins.has(`${out[out.length - 1].split(/\s+/).pop()}|${l.split(/\s+/)[0]}`);
      out[out.length - 1] += (split ? "" : " ") + l;
    } else out.push(l);
  }
  return out.map(tidy).join("\n");
};

const LINKED =
  /^(\(|\[|I,|II,|പ്രസ്താവന|എല്ലാ|ഇവ|മേൽപ്പറഞ്ഞ|ഇതൊന്നുമല്ല|മുകളിൽ)|ഒന്നുമല്ല|ആരുമല്ല|ഇവയൊന്നുമല്ല|of the above|^Only \(|ശരിയാണ്|ശരിയാകാം|ശരി$/i;

// "44 -ാം" / "2023- ൽ" → "44-ആം" / "2023-ൽ" (a vowel sign after a hyphen renders as a dotted circle)
const numberSuffix = (s) => s.replace(/(\d)\s*-\s*(?=[ഀ-ൿ])/g, "$1-").replace(/(\d)-ാ/g, "$1-ആ");

const result = [];
for (const q of qs) {
  if (cfg.exclude[q.n]) continue;
  if (q.error) throw new Error(`Q${q.n} not parsed and not excluded`);
  if (!q.key || q.key === "X") continue; // deleted by PSC
  const fix = cfg.fixes[q.n] || {};
  const question = numberSuffix(fix.question ?? joinLines(q.question));
  const options = (fix.options ?? q.options).map(tidy).map(numberSuffix);
  if (options.length !== 4 || options.some((o) => !o)) throw new Error(`Q${q.n} has empty options`);
  const topic = cfg.topics[q.n];
  if (!topic) throw new Error(`Q${q.n} has no topic`);
  const factCheck = cfg.factCheck?.[q.n];
  if (topic === "current-affairs" && factCheck?.status !== "verified") throw new Error(`Q${q.n}: current affairs needs a verified factCheck`);
  result.push({
    id: `${cfg.idPrefix}-q${String(q.n).padStart(3, "0")}`,
    topic,
    lang: ML.test(question + options.join("")) ? "ml" : HI.test(question + options.join("")) ? (cfg.devanagariLang ?? "hi") : AR.test(question + options.join("")) ? "ar" : "en",
    question,
    options,
    answer: "ABCD".indexOf(q.key),
    ...(fix.fixedOrder || options.some((o) => LINKED.test(o)) ? { fixedOrder: true } : {}),
    source: { ...cfg.source, qNo: q.n },
    ...(factCheck ? { factCheck } : {}),
  });
}

const header = `// ${cfg.title}
// Generated from the official Kerala PSC ${cfg.source.booklet ? `question paper (booklet ${cfg.source.booklet}) and answer key.` : "online-test answer key, which carries the question text."}
// Paper: ${cfg.source.paperUrl}
// Key (${cfg.source.keyType}): ${cfg.source.keyUrl}
// Left out: ${Object.entries(cfg.exclude).map(([n, why]) => `Q${n} (${why})`).join(", ")}
`;
writeFileSync(outFile, `${header}\nexport default ${JSON.stringify(result, null, 2)};\n`);
console.log(`${cfg.idPrefix}: ${result.length} questions written`);
