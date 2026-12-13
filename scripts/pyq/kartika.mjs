// Reads a Kerala PSC paper whose Malayalam is set in the Unicode font Kartika (2025 HSA papers and others where
// convert.mjs gives Latin-extended junk such as "íĒĘĉđŗïđÝ"). The PDF's own text layer can't be used: the Kartika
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
export const PRE = { 279: "െ", 280: "േ", 281: "ൈ" };
export const RA = 343;
export const POST = { 342: "്യ", 345: "്വ", 299: "്ല" };
// Simple (non-CID) Kartika subsets come out as U+100000 + font index * 0x1000 + char code; CMAPS[font index] maps code -> gid.
export function decode(s, fonts = [], cmaps = {}) {
  const t = [...s].map((ch) => {
    const cp = ch.codePointAt(0);
    if (cp >= 0x100000) { const k = (cp - 0x100000) >> 12, code = cp & 0xfff, m = cmaps[fonts[k]] || {}; return m[code] ?? -code; }
    return cp >= 0xf0000 ? cp - 0xf0000 : ch;
  }).map((g) => (typeof g === "number" && g > 0 && g < 100 ? String.fromCharCode(g + 29) : g));
  let out = "";
  const glyph = (g) => GID[g] ?? `⟦${g}⟧`;
  for (let i = 0; i < t.length; i++) {
    const g = t[i];
    if (typeof g === "string") { out += g; continue; }
    if (g in PRE || g === RA) {
      let sign = "", ra = false;
      while (i < t.length && (t[i] in PRE || t[i] === RA)) { if (t[i] === RA) ra = true; else sign += PRE[t[i]]; i++; }
      let base = "";
      if (i < t.length && typeof t[i] === "number") { base = glyph(t[i]); i++; while (i < t.length && t[i] in POST) { base += POST[t[i]]; i++; } }
      if (ra) base += "്ര";
      if (sign === "െെ") sign = "ൈ";
      if (sign && t[i] === 273) { sign = sign === "െ" ? "ൊ" : "ോ"; i++; }
      else if (sign === "െ" && t[i] === 286) { sign = "ൌ"; i++; }
      out += base + sign; i--; continue;
    }
    if (g in POST) out += POST[g]; else out += glyph(g);
  }
  return out.replace(/്്/g, "്");
}

// pdfjs gives text-content strings from ToUnicode; a patched copy of its worker returns Kartika glyphs as
// U+F0000 + CID (the CID font, Identity-mapped so CID = glyph id) or U+100000 + font no. × 0x1000 + char code
// (the simple TrueType subsets, whose code -> glyph id map is read from the embedded font's cmap).
function patchedWorker() {
  const dir = new URL("./node_modules/pdfjs-dist/legacy/build/", import.meta.url);
  const out = new URL("pdf.worker.kartika.mjs", dir);
  if (!existsSync(fileURLToPath(out))) {
    const w = readFileSync(fileURLToPath(new URL("pdf.worker.mjs", dir)), "utf8");
    const from = "const glyphUnicode = glyph.unicode;";
    if (!w.includes(from)) throw new Error("pdfjs worker changed: patch point not found");
    writeFileSync(fileURLToPath(out), w.replace(from,
      'const glyphUnicode = !(font.name||"").includes("Kartika") ? glyph.unicode : font.composite ? String.fromCodePoint(0xF0000 + glyph.originalCharCode) : (() => { const r = (globalThis.__kfonts ||= []); let k = r.indexOf(font.name); if (k < 0) { r.push(font.name); k = r.length - 1; } return String.fromCodePoint(0x100000 + k * 0x1000 + glyph.originalCharCode); })();'));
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
  process.stdout.write(decode(text, globalThis.__kfonts || [], await simpleFontCmaps(bytes)));
}
