// Extracts a Kerala PSC question paper PDF and converts its legacy ASCII Malayalam font to Unicode.
// Usage: node convert.mjs <pdf> [--debug]
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { readFileSync } from "node:fs";

export const MAP = {
  // independent vowels
  A: "അ", B: "ആ", C: "ഇ", D: "ഉ", E: "ഊ", F: "ഋ", I: "എ", J: "ഏ", K: "ഒ", "@": "ഃ",
  // vowel signs (post-base)
  L: "ാ", "]": "ി", "}": "ീ", O: "ു", P: "ൂ", Q: "ൃ", T: "ൗ", U: "ം", V: "്", "|": "്യ",
  // consonants
  W: "ക", X: "ഖ", Y: "ഗ", Z: "ഘ", "[": "ങ", "\\": "ച", "^": "ജ", _: "ഞ",
  a: "ട", b: "ഠ", c: "ഡ", d: "ഢ", e: "ണ", f: "ത", g: "ഥ", h: "ദ", i: "ധ", j: "ന",
  k: "പ", l: "ഫ", m: "ബ", n: "ഭ", o: "മ", p: "യ", q: "ര", r: "റ", s: "ല", t: "ള",
  u: "ഴ", v: "വ", w: "ശ", x: "ഷ", y: "സ", z: "ഹ",
  // chillus
  "¡": "ർ", "¢": "ൻ", "¦": "ൺ", "¤": "ൽ", "¥": "ൾ",
  // conjuncts
  "¨": "ക്ക", "¾": "ത്ത", "Ð": "ന്ന", "Õ": "പ്പ", "Ÿ": "ട്ട", "°": "ങ്ങ", "¹": "ണ്ണ",
  "º": "ണ്ട", "ç": "ള്ള", "Ç": "ദ്ദ", "À": "ത്ഥ", "ñ": "സ്ത", "ƒ": "ക്ഷ", "ß": "യ്ക", "è": "ശ്ര",
  "ò": "സ്ഥ", "Ò": "മ്പ", "£": "ന്റ", "©": "ക്ത", "ã": "റ്റ", "Ú": "മ്മ", "Í": "ന്ത", "ô": "സ്സ",
  "ì": "ഷ്ട", "Ì": "ന്ധ", "Ë": "ങ്ക", "á": "യ്യ", "¼": "ണ്ഡ", "μ": "ഞ്ച", "³": "ജ്ഞ", "Ø": "സ്ക",
  "ë": "ഷ്ക", "±": "ച്ഛ", "®": "ഗ്ന", "Â": "ദ്ഭ", "´": "ഞ്ഞ", "Î": "ന്ദ", "ó": "സ്ഫ",
  "È": "ദ്ധ", "ð": "സ്റ്റ", "`": "ഞ്ജ", "Ã": "ത്സ", "½": "ണ്മ", "é": "ശ്ച", "ê": "ശ്ശ", "«": "ഗ്ഗ",
  "à": "യ്ക്ക", "²": "ജ്ജ", "‚": "ങ", "Ó": "ന്മ", "Ä": "ത്മ", M: "ച്ഛ", "&": "-", "—": "_", "ˆ": "ച്ച",
  // newer font build (2024–26 papers): Þ = ച (so Þÿ = ച്ച), î = ഞ്ഞ, ù = ഹ്മ, í = ഝ, Ý = ഞ, å = ൽക്ക
  "Þ": "ച", "î": "ഞ്ഞ", "ù": "ഹ്മ", "í": "ഝ", "Ý": "ഞ", "å": "ൽക്ക",
  "Š": "ല്ല", "‹": "വ്വ", "û": "ക്ട", "„": "ക്ല", "…": "ഗ്ല", "ä": "ൽക", "¯": "ഗ്മ", "–": "–",
  // post-base consonant signs
  "Æ": "ഞ്ജ", "Ï": "ന്ഥ", "ø": "ത്ര",
  "~": "്വ", "æ": "്ല", "›": "്ട", "Å": "്ത", "×": "്പ", "õ": "്സ", "Ô": "്ന", "Ü": "്മ", "É": "്ദ",
};
export const PRE = { R: "െ", S: "േ", N: "്ര" };
// glyphs that attach to the preceding consonant (ÿ doubles it: \ÿ = ച്ച, vÿ = വ്വ)
const POST = new Set(["|", "~", "æ", "›", "Å", "×", "õ", "ÿ", "Ô", "Ü", "É"]);
const lastConsonant = (s) => {
  const m = s.match(/[ക-ഹ](?!.*[ക-ഹ])/u);
  return m ? m[0] : "";
};
const fixVowels = (s) =>
  s.replace(/്്/g, "്").replace(/എെ/g, "ഐ").replace(/ഇൗ/g, "ഈ").replace(/ഒാ/g, "ഓ").replace(/ഉൗ/g, "ഊ").replace(/ഒൗ/g, "ഔ");

const isMl = (ch) => ch in MAP || ch in PRE;

export function convert(src) {
  let out = "";
  let unknown = new Set();
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch in PRE) {
      // collect prebase signs: R, S, RR (ai), N (്ര)
      let e = "", ra = false;
      while (i < src.length && src[i] in PRE) {
        if (src[i] === "N") ra = true;
        else e += src[i];
        i++;
      }
      // base cluster: one glyph plus following post-base consonant signs (്യ)
      let base = "";
      let ya = "";
      if (i < src.length) {
        const g = src[i];
        base = MAP[g] ?? `⟨${g}⟩`;
        if (!(g in MAP)) unknown.add(g);
        i++;
        while (i < src.length && POST.has(src[i])) {
          if (src[i] === "|") ya += "്യ";
          else if (src[i] === "ÿ") base += "്" + lastConsonant(base);
          else base += MAP[src[i]];
          i++;
        }
      }
      if (ra) base += "്ര";
      base += ya;
      let sign = e === "RR" ? "ൈ" : e === "R" ? "െ" : e === "S" ? "േ" : "";
      if (sign && src[i] === "L") { sign = sign === "െ" ? "ൊ" : "ോ"; i++; }
      else if (sign === "െ" && src[i] === "T") { sign = "ൌ"; i++; }
      out += base + sign;
      i--;
      continue;
    }
    if (ch === "ÿ") out += "്" + lastConsonant(out);
    else if (ch in MAP) out += MAP[ch];
    else if (/[\s0-9.,:;()\-?'"/!&=+%*]/.test(ch)) out += ch;
    else { out += `⟨${ch}⟩`; unknown.add(ch); }
  }
  return { text: fixVowels(out), unknown };
}

async function extract(file) {
  const doc = await getDocument({ data: new Uint8Array(readFileSync(file)), isEvalSupported: false }).promise;
  const pages = [];
  const fontStats = {};
  for (let p = 1; p <= doc.numPages; p++) {
    const tc = await (await doc.getPage(p)).getTextContent();
    pages.push(tc.items);
    for (const it of tc.items) {
      const s = (fontStats[it.fontName] ||= { ml: 0, all: 0 });
      for (const ch of it.str) { s.all++; if ("]¨¾¡Ð¤|\\}LOVW".includes(ch)) s.ml++; }
    }
  }
  const mlFonts = new Set(Object.entries(fontStats).filter(([, s]) => s.all > 20 && s.ml / s.all > 0.12).map(([f]) => f));
  const unknownAll = new Set();
  let text = "";
  pages.forEach((items, idx) => {
    let line = "", lastY = null, mlRun = "";
    const flush = () => { if (mlRun) { const r = convert(mlRun); r.unknown.forEach((u) => unknownAll.add(u)); line += r.text; mlRun = ""; } };
    for (const it of items) {
      const y = it.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > 2) { flush(); text += line + "\n"; line = ""; }
      if (mlFonts.has(it.fontName)) mlRun += it.str;
      else { flush(); line += it.str; }
      lastY = y;
    }
    flush();
    text += line + `\n--- page ${idx + 1} ---\n`;
  });
  return { text, unknown: unknownAll, mlFonts, fontStats };
}

if (process.argv[2]) {
  const r = await extract(process.argv[2]);
  console.log(r.text);
  if (process.argv.includes("--debug")) console.error("ML fonts:", [...r.mlFonts], "unknown:", [...r.unknown].join(" "));
}
