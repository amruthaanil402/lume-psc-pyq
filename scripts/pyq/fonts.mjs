import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { readFileSync } from "node:fs";
const doc = await getDocument({ data: new Uint8Array(readFileSync(process.argv[2])), isEvalSupported: false }).promise;
const page = await doc.getPage(2);
const tc = await page.getTextContent();
const fonts = {};
for (const it of tc.items) { const f = tc.styles[it.fontName]?.fontFamily + "|" + it.fontName; fonts[f] = (fonts[f]||0)+1; }
console.log(doc.numPages, fonts);
const ops = await page.getOperatorList();
for (const [k,v] of Object.entries(page.commonObjs._objs || {})) { if (v?.data?.name) console.log(k, v.data.name, v.data.loadedName); }
