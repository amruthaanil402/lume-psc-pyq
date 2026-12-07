// Splits converted paper text into questions and joins the answer key.
// Usage: node parse.mjs <converted.txt> <key.txt> <out.json>
import { readFileSync, writeFileSync } from "node:fs";

const [, , paperFile, keyFile, outFile] = process.argv;
let text = readFileSync(paperFile, "utf8").replace(/^﻿/, "");
// skip the instructions page (its numbered rules look like questions)
const p1 = text.indexOf("--- page 1 ---");
if (p1 > 0 && text.slice(0, p1).includes("നിർദ്ദേശങ്ങൾ")) text = text.slice(p1);
text = text.replace(/\{P\.T\.O\.\}/g, "");
// typesetting soft hyphens inside Malayalam words ("ഇന്ത്യ-ക്കാരെ", "പേരി-\nലാണ്")
text = text.replace(/([ഀ-ൿ])-\n?(?=[ഀ-ൿ])/g, "$1");
// some papers write options as "A) …" instead of "(A) …"
text = text.replace(/(^|[\s])([A-D])\)\s/gm, "$1($2) ");

// drop page furniture
text = text
  .split("\n")
  .filter((l) => {
    const t = l.trim();
    if (!t) return false;
    if (/^--- page \d+ ---$/.test(t)) return false;
    if (/^\[P\.T\.O\.\]$/.test(t)) return false;
    if (/^[A-D]$/.test(t) || /^\d{1,2}$/.test(t)) return false;
    if (/^(A\s*)?\d{3}\/20\d\d(\s*-\s*M)?(\s*A?\d*)?$/.test(t)) return false;
    if (/^A?\s*\d{3}\/20\d\d-M\s*A?\d*$/.test(t)) return false;
    return true;
  })
  .join("\n");

// find question starts 1..100 in order
const starts = [];
let from = 0;
for (let n = 1; n <= 100; n++) {
  const re = new RegExp(`(^|\\n)\\s*${n}\\s*\\.\\s`, "g");
  re.lastIndex = from;
  const m = re.exec(text);
  if (!m) { starts.push(null); continue; }
  starts.push(m.index + m[1].length);
  from = m.index + m[0].length;
  // numbered lists inside a question ("1. നാനാസാഹിബ് – …") must not be taken as the next
  // question: the next question starts only after this one's (D) option
  const d = text.indexOf("(D)", from);
  if (d > 0) from = d;
}

const key = {};
for (const m of readFileSync(keyFile, "utf8").matchAll(/(?:^|\s)(\d{1,3})\s+([A-DX])(?=\s|$)/g)) key[+m[1]] = m[2];

const out = [];
for (let n = 1; n <= 100; n++) {
  const s = starts[n - 1];
  if (s == null) { out.push({ n, error: "start not found" }); continue; }
  const nextStart = starts.slice(n).find((x) => x != null) ?? text.length;
  let block = text.slice(s, nextStart).replace(new RegExp(`^\\s*${n}\\s*\\.\\s*`), "");
  // options: last (A) (B) (C) (D)
  const ia = block.lastIndexOf("(A)"), ib = block.lastIndexOf("(B)"), ic = block.lastIndexOf("(C)"), id = block.lastIndexOf("(D)");
  if (!(ia >= 0 && ia < ib && ib < ic && ic < id)) { out.push({ n, error: "options not found", raw: block }); continue; }
  const clean = (x) => x.replace(/\s*\n\s*/g, " ").replace(/\s{2,}/g, " ").trim();
  const question = block.slice(0, ia).trim().split("\n").map((l) => l.trim()).join("\n");
  const options = [block.slice(ia + 3, ib), block.slice(ib + 3, ic), block.slice(ic + 3, id), block.slice(id + 3)].map(clean);
  out.push({ n, question, options, key: key[n] ?? null });
}
writeFileSync(outFile, JSON.stringify(out, null, 1));
console.log(`parsed ${out.filter((q) => !q.error).length}/100, errors: ${out.filter((q) => q.error).map((q) => q.n + ":" + q.error).join(", ") || "none"}; key entries: ${Object.keys(key).length}`);
