// Extracts a Kerala PSC paper whose Hindi is set in the legacy ASCII font SHREE-DEV-0708 (and its SHREE-DEV7-0708E
// variant; HSA Hindi 040/2022) and converts that text to Unicode Devanagari. Text in other fonts is kept as it is.
// Usage: node devconvert.mjs <pdf> [--debug]
// The font draws ि (and the "िं" glyph q) before the consonant cluster it belongs to and the reph (©, and the
// reph-plus-vowel glyphs u, }) after the syllable it sits on; convertDev() moves both to Unicode order.
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { readFileSync } from "node:fs";

// Each value is the Unicode it stands for; "$" and ">" are the closing strokes of क / फ / रू and of the ट-row letters.
export const DEV = {
  A: "अ", B: "इ", C: "उ", D: "ऊ", E: "ए", F: "ऋ",
  H: "क", I: "ख", J: "ग", K: "घ", M: "च", N: "छ", O: "ज", P: "झ", Q: "ट", R: "ठ", S: "ड", T: "ढ", U: "ण",
  V: "त", W: "थ", X: "द", Y: "ध", Z: "न", n: "प", "\\": "फ", "~": "ब", "^": "भ", _: "म", "`": "य", a: "र", b: "ल",
  d: "व", e: "श", f: "ष", g: "स", h: "ह", j: "क्ष", k: "ज्ञ", l: "श्र", "ê": "रू", "é": "रु", "Ñ": "दृ", "ö": "हृ",
  // half forms and conjuncts
  "Š": "क्", "ñ": "स्", "Ý": "न्", "Ë": "त्", "í": "श्", "ì": "व्", "ã": "ब्", "î": "ष्", "å": "म्", "Ü": "ध्",
  "Ê": "ण्", "ë": "ल्", "½": "ग्", "Ï": "थ्", "À": "च्", "Á": "ज्", "ú": "क्ष्",
  "„": "ल्ल", "Ì": "त्र", "Î": "त्त्", "Ð": "द्र", "Û": "द्व", "Ú": "द्य", "Õ": "द्ध", "Ô": "द्द", "Ù": "द्म",
  "ò": "स्र", "ó": "स्त्र", "ø": "ह्य", "÷": "ह्म", "ƒ": "च्च", "Þ": "न्न", "Å": "ट्ट", "ï": "ष्ट", "ð": "ष्ठ", "á": "प्त", "º": "क्त", "à": "प्र", "ß": "प्",
  // vowel signs and marks
  m: "ा", r: "ी", s: "ी", w: "ु", "þ": "ु", y: "ू", "ÿ": "ू", z: "ू", "¥": "ृ", o: "े", "¡": "ै",
  "|": "ें", "¢": "ैं", t: "ीं", "§": "ं", "¨": "ं", "±": "ँ", "°": "ॅ", "²": "्", "«": "्र", "´": "्र", "ç": "्य",
  "&": "।", $: "", ">": "",
  // SHREE-DEV7-0708E as set in HSA Sanskrit 014/2022 (checked against the rendered pages)
  "‘": "म", "¶": "य", "…": "ः", "“": "ङ्ग", "»": "ख्", "Ä": "ञ्", "#": "ञ्च्", L: "ङ", "@": "ऽ", "³": "क्",
  "œ": "श्व", "ä": "भ्", "¹": "क्व", x: "ु",
};
const PRE_I = new Set(["{", "p", "["]); // ि drawn before its cluster
const PRE_IM = "q"; // िं drawn before its cluster
const REPH = { "©": "", u: "ी", "}": "े", "ª": "ण्", "£": "ै" }; // £ = reph + ै (SHREE-DEV7-0708E) // reph, reph + ी, reph + े, reph + ण्
const NUKTA = new Set(["‹", "μ"]); // drawn before the consonant

const CONS = /[\u0915-\u0939\u0958-\u095F]/u;
const isHalf = (s) => s.endsWith("्") && !s.endsWith("्र") && !s.endsWith("्य");

// One cluster from position i: any half forms, then one consonant with its nukta, ्र / ्य and closing strokes.
function cluster(src, i) {
  let out = "", nukta = false;
  while (i < src.length) {
    const ch = src[i];
    if (NUKTA.has(ch)) { nukta = true; i++; continue; }
    const v = DEV[ch];
    if (v === undefined) break;
    if (v === "" ) { i++; continue; }
    if (!CONS.test(v)) break;
    out += v + (nukta ? "़" : ""); nukta = false; i++;
    // a half form followed by the bar m is the full letter (Îm = त्त)
    if (isHalf(v) && src[i] === "m") { out = out.slice(0, -1); i++; }
    else if (isHalf(v)) continue;
    while (i < src.length && (src[i] === "$" || src[i] === ">" || src[i] === "«" || src[i] === "´" || src[i] === "ç")) { out += DEV[src[i]]; i++; }
    break;
  }
  return [out, i];
}

// Moves a reph (र्) in front of the syllable that ends at the end of `out`.
function addReph(out) {
  if (out.endsWith("इ")) return out.slice(0, -1) + "ई"; // B© = ई
  let j = out.length;
  while (j > 0 && /[\u093E-\u094C\u0901\u0902\u0945]/u.test(out[j - 1])) j--;
  if (j > 0 && out[j - 1] === "़") j--;
  if (j > 0 && CONS.test(out[j - 1])) j--;
  while (j > 1 && out[j - 1] === "्" && CONS.test(out[j - 2])) j -= 2;
  return out.slice(0, j) + "र्" + out.slice(j);
}

export function convertDev(src) {
  let out = "";
  const unknown = new Set();
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (PRE_I.has(ch) || ch === PRE_IM) {
      const [c, k] = cluster(src, i + 1);
      out += c + "ि" + (ch === PRE_IM ? "ं" : "");
      i = k - 1;
      continue;
    }
    if (ch in REPH) { out = addReph(out) + REPH[ch]; continue; }
    if (NUKTA.has(ch)) { const [c, k] = cluster(src, i); out += c; i = k - 1; continue; }
    if (ch in DEV) { out += DEV[ch]; continue; }
    if (/[\s0-9.,:;()\-?'"/!=+%*–]/.test(ch)) { out += ch; continue; }
    out += `⟨${ch}⟩`; unknown.add(ch);
  }
  const text = out
    .replace(/ाे/g, "ो").replace(/ाै/g, "ौ").replace(/ाॅ/g, "ॉ").replace(/ाें/g, "ों").replace(/ाैं/g, "ौं")
    .replace(/अा/g, "आ").replace(/आे/g, "ओ").replace(/आै/g, "औ").replace(/आॅ/g, "ऑ").replace(/आें/g, "ओं").replace(/आैं/g, "औं")
    .replace(/्ा/g, "").replace(/्ो/g, "े").replace(/्ौ/g, "ै").replace(/्([\u093E-\u094C])/g, "$1").replace(/अो/g, "ओ").replace(/अौ/g, "औ").replace(/अॉ/g, "ऑ").replace(/एे/g, "ऐ").replace(/।।/g, "॥");
  return { text, unknown };
}

async function extract(file) {
  const doc = await getDocument({ data: new Uint8Array(readFileSync(file)), isEvalSupported: false, useSystemFonts: false }).promise;
  const unknownAll = new Set();
  let text = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    await page.getOperatorList();
    const tc = await page.getTextContent();
    let line = "", run = "", lastY = null;
    const flush = () => { if (run) { const r = convertDev(run); r.unknown.forEach((u) => unknownAll.add(u)); line += r.text; run = ""; } };
    for (const it of tc.items) {
      const f = page.commonObjs.has(it.fontName) ? page.commonObjs.get(it.fontName).name || "" : "";
      const y = it.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > 2) { flush(); text += line + "\n"; line = ""; }
      if (/SHREE-DEV/i.test(f)) run += it.str;
      else if (!it.str.trim() && run) run += it.str;
      else { flush(); line += it.str; }
      lastY = y;
    }
    flush();
    text += line + `\n--- page ${p} ---\n`;
  }
  return { text, unknown: unknownAll };
}

if (process.argv[2]) {
  const r = await extract(process.argv[2]);
  console.log(r.text);
  if (process.argv.includes("--debug")) console.error("unknown:", [...r.unknown].join(" "));
}
