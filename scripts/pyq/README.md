# PYQ pipeline

Turns an official Kerala PSC LDC question paper (PDF with text, not a scan) and its answer key
into a question module in `src/data/ldc/pyq/`. Kept separate from the app so its dependency
(`pdfjs-dist`) stays out of the site bundle.

```powershell
cd scripts/pyq
npm install
```

## Steps for one paper

1. **Paper text.** Kerala PSC papers use a legacy ASCII Malayalam font. `convert.mjs` reads the PDF
   and maps the glyphs to Unicode Malayalam (pre-base signs, conjunct signs, doubling).
   ```powershell
   node convert.mjs paper.pdf | Out-File -Encoding utf8 papers/069_2017.txt
   ```
   If the output is Latin-extended junk ("íĒĘĉđŗïđÝ"), the paper's Malayalam is set in the Unicode font
   Kartika or SHREE-MALX-0501 (the 2025 HSA papers, e.g. Mathematics 101/2025, Malayalam 096/2025): use `node kartika.mjs paper.pdf` instead. It reads each glyph's id
   and maps it to Malayalam with the table for that font; unmapped glyphs come out as ⟦gid⟧ and need adding to the table.
   Hindi papers: the 2025 HSA Hindi paper's Shree-DevX-0001 is read by `kartika.mjs` too (its `DEVX` table); papers in the
   legacy ASCII Devanagari font SHREE-DEV-0708 (HSA Hindi 040/2022) or SHREE-DEV7-0708E (HSA Sanskrit 014/2022) go through
   `node devconvert.mjs paper.pdf`. Set `"devanagariLang": "sa"` in a Sanskrit paper's config.
   Arabic papers set in AlQalamQuranMajeedWeb (HSA Arabic 033/2024): `node kartika.mjs paper.pdf --rtl` (its `ARABIC` table; lines are
   rebuilt right to left and the harakat attached to their words).
2. **Answer key text.** The key PDF is plain text:
   ```powershell
   node extract.mjs key.pdf | Out-File -Encoding utf8 papers/069_2017_key.txt
   ```
3. **Split into questions.** Finds Q1–Q100 and their (A)–(D) options and joins the key
   (`X` = deleted by PSC).
   ```powershell
   node parse.mjs papers/069_2017.txt papers/069_2017_key.txt papers/069_2017.json
   ```
4. **Review and config.** Read every question against the PDF (`node review.mjs papers/069_2017.json 1 50`
   prints questions with the keyed answer marked `*`). Record in `papers/<code>.config.json`:
   - `topics`: the LDC topic id of each kept question (the build fails if one is missing),
   - `fixes`: text the converter got wrong (`question` and/or `options`),
   - `exclude`: questions to leave out, with the reason (current affairs from papers before 2024,
     outdated "current" questions, unreadable text, questions that need a picture or underlining,
     and, for non-LDC exams, anything outside the LDC syllabus such as police law or forestry),
   - `factCheck`: required for every `current-affairs` question
     (`{ status: "verified", checkedOn, note, sources: [...] }`); the build fails without it.
   See the existing configs.
5. **Build the module.**
   ```powershell
   node build.mjs papers/069_2017.json papers/069_2017.config.json ../../src/data/ldc/pyq/ldc-2017-069.js
   ```
6. Import the module in `src/data/ldc/questions.js` and add it to `papers`
   (`kind: "ldc"` for LDC papers, `kind: "other"` for other PSC exams).

## Where to find papers

- `https://www.keralapsc.gov.in/index.php/answerkey_omrexams` lists OMR exams from about 2019 with
  links to both the question paper and the answer keys. Most papers there have a text layer.
- `…/previous-question-papers` (2014–2016) holds scans only; they need OCR.

## Fonts

`fonts.mjs` lists the fonts in a PDF, which helps when a new paper uses a different font.
`convert.mjs` handles the legacy ASCII Malayalam font used in most papers up to 2024. Two newer
encodings are **not** handled yet: the Latin-extended font in 170/2024 (LGS) and the visual-order
Unicode with ASCII conjuncts in 017/2025 (10th-level prelims).

Scanned papers (no text layer) need OCR first; this pipeline does not do OCR.
