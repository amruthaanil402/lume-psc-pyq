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
import { fileURLToPath } from "node:url";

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
const TABLES = [[/Kartika/, KARTIKA], [/SHREE-MALX/, SHREE]];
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
function patchedWorker() {
  const dir = new URL("./node_modules/pdfjs-dist/legacy/build/", import.meta.url);
  const out = new URL("pdf.worker.glyphs.mjs", dir);
  if (!existsSync(fileURLToPath(out))) {
    const w = readFileSync(fileURLToPath(new URL("pdf.worker.mjs", dir)), "utf8");
    const from = "const glyphUnicode = glyph.unicode;";
    if (!w.includes(from)) throw new Error("pdfjs worker changed: patch point not found");
    writeFileSync(fileURLToPath(out), w.replace(from,
      'const glyphUnicode = !/Kartika|SHREE-MALX/.test(font.name||"") ? glyph.unicode : (() => { const key = font.composite ? "__kcid" : "__kfonts"; const r = (globalThis[key] ||= []); let k = r.indexOf(font.name); if (k < 0) { r.push(font.name); k = r.length - 1; } return String.fromCodePoint((font.composite ? 0xE0000 : 0x100000) + k * 0x1000 + glyph.originalCharCode); })();'));
  }
  return out.href;
}

async function simpleFontCmaps(bytes) {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true }), cmaps = {};
  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFDict) || String(obj.get(PDFName.of("Type"))) !== "/FontDescriptor") continue;
    const name = String(obj.get(PDFName.of("FontName"))).slice(1).replace(/#2C/g, ",");
    const ff = obj.get(PDFName.of("FontFile2"));
    if (!name.includes("Kartika") || !ff) continue;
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

if (process.argv[2]) {
  const bytes = readFileSync(process.argv[2]);
  GlobalWorkerOptions.workerSrc = patchedWorker();
  const doc = await getDocument({ data: new Uint8Array(bytes), isEvalSupported: false }).promise;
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
  process.stdout.write(decode(text, globalThis.__kfonts || [], await simpleFontCmaps(bytes), globalThis.__kcid || []));
}
