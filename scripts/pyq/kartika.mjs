// Reads a Kerala PSC paper whose Malayalam is set in the Unicode fonts Kartika or SHREE-MALX-0501 (2025 HSA papers
// and others where convert.mjs gives Latin-extended junk such as "íĒĘĉđŗïđÝ" or empty text). The PDF's own text layer can't be used: the Kartika
// subsets have no glyph names and their ToUnicode maps several glyphs to one letter. So this reads the glyph id of
// every Kartika character and maps glyph ids to Malayalam (GID below: each entry was checked against the drawn glyph).
//   node kartika.mjs paper.pdf > papers/099_2025.txt
// Unmapped glyphs come out as ⟦gid⟧: draw them (fontkit glyph paths) and add them to GID.
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/legacy/build/pdf.mjs";
import { PDFDocument, PDFName, PDFDict } from "pdf-lib";
import * as fontkit from "fontkit";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";

// glyph id -> Unicode. Kartika's Latin glyphs sit at char code − 29 (space 3, "(" 11, "." 17 …).
export const GID = {
  221: "ം", 231: "എ", 223: "അ", 224: "ആ", 225: "ഇ", 226: "ഈ", 227: "ഉ", 228: "ഊ", 232: "ഏ", 233: "ഐ", 234: "ഒ", 235: "ഓ",
  237: "ക", 238: "ഖ", 239: "ഗ", 240: "ഘ", 242: "ച", 244: "ജ", 247: "ട", 249: "ഡ",
  251: "ണ", 252: "ത", 253: "ഥ", 254: "ദ", 255: "ധ", 256: "ന", 257: "പ", 258: "ഫ", 259: "ബ", 260: "ഭ", 261: "മ", 262: "യ", 263: "ര", 264: "റ",
  265: "ല", 266: "ള", 267: "ഴ", 268: "വ", 269: "ശ", 270: "ഷ", 271: "സ", 272: "ഹ",
  273: "ാ", 274: "ി", 275: "ീ", 276: "ു", 277: "ൂ", 278: "ൃ", 285: "്", 286: "ൗ", 423: "ു", 424: "ൂ",
  301: "ക്", 303: "ഗ്", 305: "ങ്", 308: "ജ്", 310: "ഞ്", 311: "ട്", 313: "ഡ്", 315: "ണ്", 316: "ത്", 320: "ന്", 321: "പ്", 322: "ഫ്", 323: "ബ്",
  326: "യ്", 329: "ല്", 331: "ഴ്", 332: "വ്", 333: "ശ്", 335: "സ്",
  337: "ൺ", 338: "ൻ", 339: "ർ", 340: "ൽ", 341: "ൾ",
  347: "ക്ത", 352: "ങ്ക", 353: "ങ്ങ", 358: "ഞ്ച", 359: "ഞ്ഞ", 360: "ട്ട", 362: "ണ്ട", 363: "ണ്ഡ", 364: "ണ്ണ", 366: "ത്ത", 367: "ത്ഥ", 369: "ത്മ", 370: "ത്സ",
  373: "ന്ത", 374: "ന്ഥ", 375: "ന്ദ", 376: "ന്ധ", 387: "റ്റ", 388: "ള്ള", 390: "ശ്ച", 393: "സ്ഥ", 395: "സ്സ", 398: "ക്ല", 408: "ഫ്ല", 114: "–", 346: "ക്ക", 348: "ക്ഷ", 350: "ഗ്ന", 354: "ച്ച", 356: "ജ്ജ", 357: "ജ്ഞ", 371: "ദ്ദ", 372: "ദ്ധ",
  377: "ന്ന", 379: "ന്റ", 380: "പ്പ", 381: "ബ്ദ", 384: "മ്പ", 385: "മ്മ", 386: "യ്യ", 394: "സ്റ്റ", 400: "ഗ്ല", 407: "പ്ല", 409: "ബ്ല", 417: "സ്ല",
};
const KARTIKA = { gid: GID, pre: { 279: "െ", 280: "േ", 281: "ൈ" }, ra: 343, post: { 342: "്യ", 345: "്വ", 299: "്ല" }, latin: (g) => (g > 0 && g < 100 ? String.fromCharCode(g + 29) : null) };

// SHREE-MALX-0501 (CID font; HSA Mathematics 101/2025 and other 2025–26 papers). Its digits start at 239 ("0").
const SHREE = {
  gid: {
    4: "ം", 6: "അ", 7: "ആ", 8: "ഇ", 10: "ഉ", 14: "എ", 15: "ഏ", 17: "ഒ",
    20: "ക", 21: "ഖ", 22: "ഗ", 24: "ങ", 25: "ച", 27: "ജ", 30: "ട", 32: "ഡ", 34: "ണ", 35: "ത", 36: "ഥ", 37: "ദ", 38: "ധ", 39: "ന",
    40: "പ", 41: "ഫ", 42: "ബ", 43: "ഭ", 44: "മ", 45: "യ", 46: "ര", 47: "റ", 48: "ല", 49: "ള", 50: "ഴ", 51: "വ", 52: "ശ", 53: "ഷ", 54: "സ", 55: "ഹ",
    56: "ാ", 57: "ി", 58: "ീ", 59: "ു", 60: "ൂ", 61: "ൃ", 68: "്", 69: "ൗ",
    100: "ക്ഷ", 104: "ക്ക", 105: "ങ്ക", 106: "ങ്ങ", 107: "ച്ച", 108: "ഞ്ച", 109: "ഞ്ഞ", 110: "ട്ട", 111: "ണ്ട", 112: "ണ്ണ", 113: "ത്ത", 114: "ന്ത",
    115: "ന്ന", 116: "പ്പ", 117: "മ്പ", 118: "മ്മ", 119: "യ്യ", 120: "വ്വ", 121: "ല്ല", 122: "ക്ല", 130: "റ്റ", 131: "ദ്ദ", 132: "സ്സ", 142: "ന്ധ",
    143: "സ്ഥ", 144: "ത്ഥ", 149: "ള്ള", 164: "ന്റ", 165: "സ്റ്റ", 173: "യ്ക്ക", 177: "സ്ത", 189: "ൺ", 190: "ൻ", 191: "ർ", 192: "ൽ", 193: "ൾ",
    5: "ഃ", 12: "ഋ", 23: "ഘ", 31: "ഠ", 33: "ഢ", 123: "ഗ്ല", 124: "പ്ല", 125: "ബ്ല", 128: "സ്ല", 133: "ഗ്ഗ", 134: "ച്ഛ", 136: "ക്ത", 137: "ത്ന",
    138: "ഷ്ട", 139: "ന്ദ", 140: "ബ്ബ", 141: "ശ്ശ", 145: "ന്ഥ", 146: "ശ്ച", 147: "ഹ്ന", 148: "ദ്ധ", 150: "ഹ്മ", 151: "ശ്ര", 152: "ത്സ", 153: "ന്മ",
    154: "ത്മ", 155: "ണ്മ", 156: "ജ്ഞ", 159: "സ്ക", 161: "ണ്ഡ", 162: "ഞ്ജ", 168: "ബ്ദ", 169: "ക്ട", 174: "ൽക്ക", 175: "ഷ്ക", 176: "ൽക",
    160: "ഗ്ന", 235: "+", 238: "/", 249: ":", 250: ";", 269: "_", 271: "‘", 272: "’",
    236: ",", 237: ".", 254: "?", 277: "-",
  },
  pre: { 62: "െ", 63: "േ" }, ra: 102, post: { 101: "്യ", 103: "്വ", 181: "്ത", 183: "്ന", 184: "്പ", 185: "്മ", 187: "്സ" },
  latin: (g) => (g >= 239 && g <= 248 ? String(g - 239) : null),
};
// Shree-DevX-0001 (CID font; HSA Hindi 100/2025): Devanagari in Unicode order (क = 23 … ह = 59) plus conjuncts and
// alternate vowel signs, read from a sheet of the embedded glyphs. \u0001 marks a pre-base ि and \u0002 a reph, which
// reorderDev() moves to Unicode order. Its digits start at 417 ("0").
const DEVX = {
  gid: {
    4: "ँ", 5: "ं", 6: "ः", 7: "अ", 9: "इ", 11: "उ", 12: "ऊ", 13: "ऋ", 17: "ए",
    23: "क", 24: "ख", 25: "ग", 26: "घ", 28: "च", 29: "छ", 30: "ज", 33: "ट", 34: "ठ", 35: "ड", 36: "ढ", 37: "ण", 38: "त", 39: "थ",
    40: "द", 41: "ध", 42: "न", 44: "प", 45: "फ", 46: "ब", 47: "भ", 48: "म", 49: "य", 50: "र", 52: "ल", 55: "व", 56: "श", 57: "ष",
    58: "स", 59: "ह", 62: "ा", 63: "\u0001", 64: "ी", 65: "ु", 66: "ू", 67: "ृ", 71: "े", 72: "ै", 73: "ॉ", 75: "ो", 76: "ौ", 77: "्",
    86: "ज़", 87: "ड़", 88: "ढ़", 89: "फ़", 95: "।", 124: "ें", 125: "े\u0002", 127: "ैं", 130: "\u0002", 132: "्र",
    134: "श्र", 136: "त्त", 137: "क्ष", 138: "ज्ञ", 139: "क्", 140: "ख्", 144: "च्", 146: "ज्", 150: "ठ्", 153: "ण्", 154: "त्",
    156: "द्", 157: "ध्", 158: "न्", 160: "प्", 162: "ब्", 163: "भ्", 164: "म्", 166: "\u0001", 167: "\u0001", 168: "ल्", 171: "व्",
    172: "श्", 173: "ष्", 174: "स्", 186: "ीं", 187: "ी\u0002", 189: "ी", 195: "ु", 196: "ू",
    201: "क्र", 203: "ग्र", 204: "ज्र", 206: "त्र", 207: "द्र", 208: "प्र", 209: "फ्र", 210: "ब्र", 211: "भ्र", 212: "म्र", 218: "क्त",
    233: "ट्ट", 246: "द्द", 247: "द्ध", 251: "द्म", 252: "द्य", 253: "द्व", 254: "न्न", 255: "प्त", 259: "श्च", 263: "ष्ट", 264: "ष्ठ",
    267: "ह्म", 268: "ह्य", 273: "दृ", 274: "रु", 275: "रू", 284: "ों", 286: "ों\u0002", 296: "हु", 297: "हू", 306: "रे",
    330: "े", 331: "ै", 332: "ें", 338: "ं", 344: "ु", 345: "ू", 349: "ृ", 355: "ु", 356: "ू", 359: "्र", 367: "ष्ट्य",
    413: ",", 415: ".", 432: "?", 454: "-",
  },
  pre: {}, ra: -1, post: {},
  latin: (g) => (g >= 417 && g <= 426 ? String(g - 417) : null),
};
// Puts the Shree-DevX pre-base ि after its cluster and the reph (र्) before the cluster it sits on.
const DC = "[\\u0915-\\u0939\\u0958-\\u095F]\\u093C?";
const CLUSTER = new RegExp("\\u0001((?:" + DC + "\\u094D)*" + DC + ")", "gu");
const REPH = new RegExp("((?:" + DC + "\\u094D)*" + DC + ")([\\u093E-\\u094C\\u0901-\\u0903\\u0945]*)\\u0002", "gu");
export function reorderDev(s) {
  return s.replace(CLUSTER, "$1ि").replace(/\u0001/g, "ि").replace(/इ\u0002/g, "ई").replace(REPH, "र्$1$2").replace(/\u0002/g, "")
    .replace(/अा/g, "आ").replace(/अो/g, "ओ").replace(/अौ/g, "औ").replace(/अॉ/g, "ऑ").replace(/एै/g, "ऐ").replace(/।।/g, "॥");
}
// AlQalamQuranMajeedWeb (a full TrueType font with no glyph names; HSA Arabic 033/2024, 116/2021): every contextual
// form maps to its base letter, read from a sheet of the embedded glyphs. The glyphs are drawn left to right, so
// readArabic() puts each line back into reading order. 564 and 642 are kashida pieces. 126 / 127 are the drawn
// ")" / "(", which are "(" / ")" in right-to-left text.
const ARABIC = { gid: { 3: " ", 119: "!", 123: "%", 126: ")", 127: "(", 130: "،", 132: ".", 133: "/", 144: ":", 149: "؟", 151: "ء", 152: "آ", 153: "أ", 155: "إ", 157: "ا", 158: "ب", 159: "ة", 160: "ت", 161: "ث", 162: "ج", 163: "ح", 165: "د", 166: "ذ", 167: "ر", 168: "ز", 169: "س", 170: "ش", 171: "ص", 172: "ض", 173: "ط", 174: "ظ", 175: "ع", 176: "غ", 181: "ـ", 182: " ", 183: "ف", 184: "ق", 185: "ك", 186: "ل", 187: "م", 188: "ن", 190: "و", 192: "ي", 193: "ً", 194: "ٌ", 195: "ٍ", 196: "َ", 197: "ُ", 198: "ِ", 199: "ّ", 200: "ْ", 203: "ه", 248: "ـ", 252: "ٰ", 254: "ٔ", 255: "ك", 256: "ى", 259: "٠", 260: "١", 261: "٢", 262: "٣", 264: "٥", 265: "٦", 266: "٧", 267: "٨", 268: "٩", 273: "–", 275: "‘", 276: "’", 333: "ك", 334: "ك", 335: "ك", 344: "ب", 346: "ت", 348: "ث", 349: "ن", 350: "ي", 368: "ا", 369: "آ", 370: "أ", 371: "إ", 373: "ل", 374: "ل", 375: "ل", 380: "ا", 382: "أ", 393: "ك", 438: "أ", 440: "ؤ", 442: "إ", 445: "ئ", 446: "ئ", 448: "ا", 450: "ب", 451: "ب", 452: "ب", 454: "ة", 456: "ت", 457: "ت", 458: "ت", 460: "ث", 461: "ث", 462: "ث", 464: "ج", 465: "ج", 466: "ج", 468: "ح", 469: "ح", 470: "ح", 472: "خ", 473: "خ", 474: "خ", 476: "د", 478: "ذ", 480: "ر", 482: "ز", 484: "س", 485: "س", 486: "س", 488: "ش", 489: "ش", 490: "ش", 492: "ص", 493: "ص", 496: "ض", 497: "ض", 500: "ط", 501: "ط", 504: "ظ", 505: "ظ", 508: "ع", 509: "ع", 510: "ع", 512: "غ", 513: "غ", 514: "غ", 516: "ف", 517: "ف", 518: "ف", 520: "ق", 521: "ق", 522: "ق", 524: "ك", 528: "ل", 529: "ل", 530: "ل", 532: "م", 533: "م", 534: "م", 536: "ن", 537: "ن", 538: "ن", 541: "ه", 542: "ه", 544: "و", 546: "ى", 549: "ي", 550: "ي", 606: "ه", 607: "ه", 645: "ك", 646: "ك", 651: "ع", 652: "غ", 654: "ي", 655: "ب", 656: "ت", 657: "ث", 686: "ن", 688: "ب", 690: "ت", 692: "ث", 693: "ن", 694: "ي", 695: "ئ", 696: "ج", 697: "ح", 698: "خ", 702: "س", 706: "ض", 707: "ط", 708: "ظ", 709: "ع", 711: "ف", 712: "ق", 713: "ك", 716: "ل", 717: "م", 718: "ه", 720: "ى", 721: "ي", 724: "ئ", 776: "ب", 778: "ت", 781: "ن", 782: "ي", 783: "ئ", 784: "ج", 785: "ح", 790: "س", 791: "ش", 793: "ع", 795: "غ", 796: "ق", 797: "ك", 800: "ل", 801: "م", 802: "ه", 847: "ب", 848: "ب", 849: "ت", 850: "ت", 859: "ج", 860: "ج", 861: "ح", 862: "ح", 863: "خ", 864: "خ", 871: "س", 872: "س", 873: "ش", 874: "ش", 877: "ص", 878: "ض", 879: "ط", 881: "ع", 882: "ع", 884: "غ", 885: "ف", 886: "ف", 887: "ق", 888: "ق", 890: "ك", 895: "ل", 896: "ل", 897: "م", 898: "م", 901: "ب", 902: "ي", 903: "ن", 904: "ن", 912: "ئ", 914: "ب", 917: "ت", 921: "ن", 923: "ي", 925: "ئ", 2181: "٤", 2183: "٦", 2184: "٧", 564: "", 642: "" }, pre: {}, ra: -1, post: {}, latin: () => null };
const TABLES = [[/Kartika/, KARTIKA], [/SHREE-MALX/, SHREE], [/Shree-DevX/i, DEVX], [/AlQalam/, ARABIC]];
const tableFor = (name) => (TABLES.find(([re]) => re.test(name || "")) || [])[1];
// Simple (non-CID) Kartika subsets come out as U+100000 + font index * 0x1000 + char code; CMAPS[font index] maps code -> gid.
// Glyph tokens: CID fonts come out as U+E0000 + cid font no. × 0x1000 + CID (CID = glyph id),
// simple TrueType subsets as U+100000 + font no. × 0x1000 + char code (cmaps maps code -> glyph id).
const tok = (tb, g) => { if (!tb) return `⟦?${g}⟧`; const l = tb.latin(g); return l ?? { tb, g }; };
export function decode(s, fonts = [], cmaps = {}, cidFonts = []) {
  const t = [...s].map((ch) => {
    const cp = ch.codePointAt(0);
    if (cp >= 0x100000) { const k = (cp - 0x100000) >> 12, code = cp & 0xfff, tb = tableFor(fonts[k]), g = (cmaps[fonts[k]] || {})[code]; return g ? tok(tb, g) : `⟦c${code}⟧`; }
    if (cp >= 0xe0000 && cp < 0xf0000) { const k = (cp - 0xe0000) >> 12; return tok(tableFor(cidFonts[k]), cp & 0xfff); }
    return ch;
  });
  let out = "";
  const glyph = (x) => x.tb.gid[x.g] ?? `⟦${x.g}⟧`;
  const isPre = (x) => typeof x === "object" && (x.g in x.tb.pre || x.g === x.tb.ra);
  const isPost = (x) => typeof x === "object" && x.g in x.tb.post;
  const is = (x, ch) => typeof x === "object" && x.tb.gid[x.g] === ch;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (typeof x === "string") { out += x; continue; }
    if (isPre(x)) {
      let sign = "", ra = false;
      while (i < t.length && isPre(t[i])) { if (t[i].g === t[i].tb.ra) ra = true; else sign += t[i].tb.pre[t[i].g]; i++; }
      let base = "";
      if (i < t.length && typeof t[i] === "object") { base = glyph(t[i]); i++; while (i < t.length && isPost(t[i])) { base += t[i].tb.post[t[i].g]; i++; } }
      if (ra) base += "്ര";
      if (sign === "െെ") sign = "ൈ";
      if (sign && is(t[i], "ാ")) { sign = sign === "െ" ? "ൊ" : "ോ"; i++; }
      else if (sign === "െ" && is(t[i], "ൗ")) { sign = "ൌ"; i++; }
      out += base + sign; i--; continue;
    }
    out += isPost(x) ? x.tb.post[x.g] : glyph(x);
  }
  return out.replace(/്്/g, "്").replace(/ഇൗ/g, "ഈ").replace(/ഒാ/g, "ഓ").replace(/ഉൗ/g, "ഊ").replace(/എെ/g, "ഐ").replace(/ഒൗ/g, "ഔ");
}

// pdfjs gives text-content strings from ToUnicode; a patched copy of its worker returns Kartika glyphs as
// U+F0000 + CID (the CID font, Identity-mapped so CID = glyph id) or U+100000 + font no. × 0x1000 + char code
// (the simple TrueType subsets, whose code -> glyph id map is read from the embedded font's cmap).
export function patchedWorker() {
  const dir = new URL("./node_modules/pdfjs-dist/legacy/build/", import.meta.url);
  const out = new URL("pdf.worker.glyphs2.mjs", dir);
  if (!existsSync(fileURLToPath(out))) {
    const w = readFileSync(fileURLToPath(new URL("pdf.worker.mjs", dir)), "utf8");
    const from = "const glyphUnicode = glyph.unicode;";
    const ws = "if (!keepWhiteSpace && category.isWhitespace) {";
    if (!w.includes(from) || !w.includes(ws)) throw new Error("pdfjs worker changed: patch point not found");
    // AlQalam subsets also map a letter to char code 32, which pdfjs would otherwise drop as a space.
    writeFileSync(fileURLToPath(out), w.replace(ws, 'if (!keepWhiteSpace && category.isWhitespace && !/AlQalam/.test(font.name||"")) {').replace(from,
      'const glyphUnicode = !/Kartika|SHREE-MALX|Shree-DevX|AlQalam/i.test(font.name||"") ? glyph.unicode : (() => { const key = font.composite ? "__kcid" : "__kfonts"; const r = (globalThis[key] ||= []); let k = r.indexOf(font.name); if (k < 0) { r.push(font.name); k = r.length - 1; } return String.fromCodePoint((font.composite ? 0xE0000 : 0x100000) + k * 0x1000 + glyph.originalCharCode); })();'));
  }
  return out.href;
}

export async function simpleFontCmaps(bytes) {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true }), cmaps = {};
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFDict) || String(obj.get(PDFName.of("Type"))) !== "/FontDescriptor") continue;
    const name = String(obj.get(PDFName.of("FontName"))).slice(1).replace(/#2C/g, ",");
    const ff = obj.get(PDFName.of("FontFile2"));
    if (!/Kartika|AlQalam/.test(name) || !ff) continue;
    const st = doc.context.lookup(ff);
    let data = Buffer.from(st.contents);
    if (String(st.dict.get(PDFName.of("Filter"))).includes("Flate")) data = inflateSync(data);
    let f; try { f = fontkit.create(data); } catch { continue; }
    if (!f.directory.tables.cmap) continue;
    const m = {};
    for (let code = 32; code < 256; code++) {
      let g = f.glyphForCodePoint(code).id; if (!g) g = f.glyphForCodePoint(0xf000 + code).id;
      if (g) m[code] = g;
    }
    cmaps[name] = m;
  }
  return cmaps;
}

// Right-to-left pages (AlQalam Arabic): pdfjs gives one item per word, its glyphs in drawing order (left to right).
// Lines that hold Arabic are rebuilt from the item positions: items right to left, each item's letters reversed, a
// space where items do not touch. Zero-width items are marks (shadda, tanwin …) and go after the letter they sit over.
const AR = /[\u0600-\u06FF]/;
const MARK = /^[\u064B-\u0652\u0670\u0654]+$/;
function arabicLine(items) {
  const marks = items.filter((it) => MARK.test(it.d));
  const words = items.filter((it) => !MARK.test(it.d)).sort((a, b) => b.x - a.x);
  // Reverse each Arabic item, but keep digit runs (Latin or Arabic-Indic) in their drawn order.
  const rev = (d) => d.match(/[0-9\u0660-\u0669]+|[^0-9\u0660-\u0669]/gu).reverse();
  const parts = words.map((w) => ({ ...w, chars: AR.test(w.d) ? rev(w.d) : [...w.d] }));
  for (const m of marks) {
    const cands = parts.filter((p) => p.d.trim() && AR.test(p.d));
    let w = cands.find((p) => m.x >= p.x && m.x <= p.x + p.w);
    if (!w) w = cands.sort((p, q) => Math.abs(p.x + p.w / 2 - m.x) - Math.abs(q.x + q.w / 2 - m.x))[0];
    if (!w) continue;
    const k = Math.min(w.chars.length - 1, Math.max(0, Math.floor((1 - (m.x - w.x) / (w.w || 1)) * w.chars.length)));
    w.chars[k] += m.d;
  }
  let out = "";
  parts.forEach((p, k) => {
    if (k) {
      const q = parts[k - 1], gap = q.x - (p.x + p.w);
      const bothArabic = AR.test(q.d) && AR.test(p.d);
      if (gap > (bothArabic ? 6 : 1.5)) out += " ";
    }
    out += p.chars.join("");
  });
  return out;
}
async function readArabic(doc, bytes) {
  const cmaps = await simpleFontCmaps(bytes);
  let text = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const tc = await (await doc.getPage(p)).getTextContent();
    const items = tc.items.filter((it) => it.str !== "").map((it) => ({ x: it.transform[4], y: it.transform[5], w: it.width,
      d: decode(it.str, globalThis.__kfonts || [], cmaps, globalThis.__kcid || []) }));
    const lines = [];
    for (const it of items) {
      const l = lines.find((l) => Math.abs(l.y - it.y) <= 5);
      if (l) l.items.push(it); else lines.push({ y: it.y, items: [it] });
    }
    lines.sort((a, b) => b.y - a.y);
    for (const l of lines) text += (l.items.some((it) => AR.test(it.d)) ? arabicLine(l.items) : l.items.map((it) => it.d).join("")).replace(/ {2,}/g, " ").trim() + "\n";
    text += `--- page ${p} ---\n`;
  }
  return text;
}

if (process.argv[2] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const bytes = readFileSync(process.argv[2]);
  GlobalWorkerOptions.workerSrc = patchedWorker();
  const doc = await getDocument({ data: new Uint8Array(bytes), isEvalSupported: false }).promise;
  if (process.argv.includes("--rtl")) { process.stdout.write(await readArabic(doc, bytes)); process.exit(0); }
  let text = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const tc = await (await doc.getPage(p)).getTextContent();
    let line = "", lastY = null;
    for (const it of tc.items) {
      const y = it.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > 2) { text += line + "\n"; line = ""; }
      line += it.str; lastY = y;
    }
    text += line + `\n--- page ${p} ---\n`;
  }
  process.stdout.write(reorderDev(decode(text, globalThis.__kfonts || [], await simpleFontCmaps(bytes), globalThis.__kcid || [])));
}
