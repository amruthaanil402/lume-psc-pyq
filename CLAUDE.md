# CLAUDE.md — LUME Learning

> **Status (2026-12-14):** Plan approved with changes. Phase 1 is built: home (hero + Kerala PSC exam list), topic picker and the practice quiz, shared by every exam with a bank (`src/data/banks.js`). **Live exams:** LDC (**491 PYQs**: 176 from two LDC papers, 315 LDC-syllabus questions from four other PSC exams) , LGS (**541 PYQs**: 326 from four 2024 LGS papers, 215 LGS-syllabus questions reused from the LDC bank) and the 10th Level Preliminary Exam (**900 PYQs**: 359 from four SSLC-level prelim papers, 2024–26, plus the whole LGS bank reused), Village Field Assistant (**771 PYQs**: 366 from four VFA papers, 2023–26, plus the rest of the LDC bank reused), Beat Forest Officer (**759 PYQs**: 374 from four BFO papers, 2023–26, plus 385 BFO-syllabus questions from the LDC bank), Firefighter (Fireman) (**1,412 PYQs**: 551 from six Fireman / Fire & Rescue Officer papers, 2022–25, plus 861 Fireman-syllabus questions from the LDC, VFA and BFO banks), the 12th Level Preliminary Exam (**1,542 PYQs**: 180 from two Plus Two level common prelim papers, 2022, plus 1,362 questions from the LDC, VFA, BFO and Fireman banks), Civil Police Officer (**1,576 PYQs**: 176 from two Police Constable papers, 2023 and 2026, plus 1,400 questions from the LDC, VFA, BFO, Fireman and 12th Prelims banks), Civil Excise Officer (**1,723 PYQs**: 182 from two Civil Excise Officer papers, 2025 and 2026, plus 1,541 questions from the LDC, VFA, BFO, Fireman, 12th Prelims and CPO banks), LD Typist (**1,181 PYQs**: 277 from three LD Typist papers, 2023, plus 904 questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO and CEO banks), Village Extension Officer (**2,002 PYQs**: 265 from three VEO papers, 2019 and 2021, plus 1,737 questions from the LDC, VFA, BFO, Fireman, CPO, CEO and LD Typist banks; topics follow the 2021 paper because the PSC has no published VEO syllabus), the Degree Level Preliminary Exam (**2,612 PYQs**: 327 from four degree-level prelim papers, 2024 and 2025, plus 2,285 questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist and VEO banks), Secretariat Assistant (**2,595 PYQs**: 178 from the 2025 Assistant / Assistant Auditor main exam, Papers I and II, plus 2,417 questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO and Degree Prelims banks), University Assistant (**2,870 PYQs**: 166 from two Assistant (Universities in Kerala) papers, 2023 and 2026, plus 2,704 questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree Prelims and Secretariat Assistant banks), Sub Inspector of Police (**2,556 PYQs**: 239 from three SI main exams, 2023–25, plus 2,317 questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree Prelims, Secretariat Assistant and University Assistant banks), Company / Corporation / Board Assistant (**3,251 PYQs**: 168 from two main exams for Assistant posts in Government companies, 2023 and 2026, plus 3,083 questions from every earlier bank), LP / UP School Teacher (**3,058 PYQs**: 442 from five LP and UP School Teacher papers, 2022–24, plus 2,616 questions from every earlier bank), and High School Teacher (HSA), which opens a list of 12 subjects. Live subjects: Social Science (**1,513 PYQs**: 120 from three HSA Social Science papers, 2022 and 2025, plus 1,393 questions from every earlier bank) Natural Science (**863 PYQs**: 116 from two HSA Natural Science papers, 2022 and 2025, plus 747 reused) Physical Science (**847 PYQs**: 90 from the 2025 HST Physical Science paper, plus 757 reused) Mathematics (**1,122 PYQs**: 183 from two HSA Mathematics papers, 2022 and 2025, plus 939 reused), English (**1,260 PYQs**: 185 from two HSA English papers, 2022 and 2025, plus 1,075 reused), Malayalam (**1,157 PYQs**: 184 from two HSA Malayalam papers, 2024 and 2025, plus 973 reused), Hindi (**797 PYQs**: 187 from two HSA Hindi papers, 2022 and 2025, plus 610 reused), Arabic (**774 PYQs**: 127 from three HST Arabic papers, 2021, 2023 and 2024, plus 647 reused) and Sanskrit (**788 PYQs**: 93 from the 2022 HSA Sanskrit paper, plus 695 reused); Urdu, Tamil and Kannada were skipped at the client's request (2026-12-14) and stay "Coming soon". Staff Nurse (**386 PYQs**, all from four Staff Nurse Gr II papers, 2021–25; no other bank has a nursing section, so nothing is reused), Junior Health Inspector (**498 PYQs**: 368 from four JHI Gr II papers, 2021–26, plus 130 anatomy, microbiology, psychology, sociology and first-aid questions from the Staff Nurse and Fireman banks), Pharmacist (**576 PYQs**, all from six Pharmacist Gr II papers, 2019–26; no other bank has a pharmacy section) KSEB Sub Engineer (**176 PYQs**, from the 2023 KSEB Sub Engineer (Electrical) paper and the 2026 Sub-Engineer paper of Thrissur's LSG electricity wing; nothing is reused) and Kerala Administrative Service (KAS) (**3,483 PYQs**: 356 from the 2020 and 2025 KAS preliminary Papers I and II, plus 3,127 questions from every earlier bank). Exams are being added one at a time, in `exams.js` order, each after the client approves the previous one; HSA subjects are added the same way, one subject at a time. KAS was skipped at the client's request (2026-12-12) and then added after KSEB Sub Engineer (2026-12-14). Every exam with papers is now live; only HSA Urdu, Tamil and Kannada stay "Coming soon". More papers are needed (see §7).

## 1. Project overview

**Client:** LUME Learning, an online learning platform
**Product:** Practice for **PYQs (previous year questions)** of Kerala PSC exams
**Audience:** Kerala PSC aspirants. Mostly students and working adults who study on their phones in short sessions.
**Scope now:** **LD Clerk (LDC)**, **LGS**, the **10th Level Preliminary Exam**, **Village Field Assistant (VFA)**, **Beat Forest Officer (BFO)**, **Firefighter (Fireman)**, the **12th Level Preliminary Exam**, **Civil Police Officer (CPO)**, **Civil Excise Officer (CEO)**, **LD Typist**, **Village Extension Officer (VEO)**, the **Degree Level Preliminary Exam**, **Secretariat Assistant**, **University Assistant**, **Sub Inspector of Police**, **Company / Corporation / Board Assistant**, **LP / UP School Teacher** and **High School Teacher (HSA): Social Science, Natural Science, Physical Science, Mathematics, English, Malayalam, Hindi, Arabic and Sanskrit** **Staff Nurse**, **Junior Health Inspector**, **Pharmacist**, **KSEB Sub Engineer** and **Kerala Administrative Service (KAS)** are live. Every other exam is listed as "Coming soon" and is not clickable.
**Look:** Modern, minimal, calm. Lots of white space, brand blue with a yellow highlight, clear type. Motion is smooth and quiet.

### Brand
- Logo supplied by the client: `public/brand/lume-logo-original.jpg`.
- `public/brand/lume-logo.png` (full logo, transparent background) is used in the navbar.
- `public/brand/lume-mark.png` (the "L" with fanned pages) is used for the favicon and footer.
- Never redraw, recolour or stretch the logo.

---

## 2. Tech stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI |
| React Router | 7 (`react-router-dom`) | Pages |
| Vite | 8 | Dev server and build |
| Tailwind CSS | 4 (`@tailwindcss/vite`) | Styling; tokens in `src/styles/index.css` `@theme` |
| GSAP | 3.15 (`gsap`, `@gsap/react`) | All animation. Plugins: ScrollTrigger, SplitText |
| Lenis | 1.3 (`lenis`) | Smooth scrolling, driven by the GSAP ticker |
| Language | JavaScript (JSX) | |

```
npm install
npm run dev       # http://localhost:5173
npm run build
npm run preview
```

**Code and hosting:**
- **Code:** GitHub, `amruthaanil402/lume-psc-pyq`, public, branch `main`.
- **Hosting:** Vercel project `lume-psc-pyq`, connected to that repo. Every push to `main` deploys to https://lume-psc-pyq.vercel.app.
- **Do not touch** the other Vercel project, `lume-learning` (https://lume-learning.vercel.app). It is the client's separate Science & Maths classes site, uploaded with Vercel Drop and not linked to Git.
- **Routing:** `vercel.json` rewrites every path to `index.html`, so client routes like `/exams/ldc` load directly.
- **Pushing:** Git is at `C:\Program Files\Git\cmd\git.exe` (not on the agent shell's PATH). Git Credential Manager stores the GitHub login.

---

## 3. Folder structure

```
public/brand/                  logo files (see §1)
scripts/pyq/                   PDF → question module pipeline (own package.json; see its README and §7)
src/
  main.jsx                     BrowserRouter + App
  App.jsx                      routes, Lenis start, scroll reset on route change
  styles/index.css             Tailwind import, @theme tokens, base styles
  lib/
    gsap.js                    registers plugins once; exports gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion
    lenis.js                   startLenis / stopLenis / getLenis / scrollToTarget
    questionBank.js            filters the bank (current-affairs rule), counts, source labels
    quizQueue.js               shuffle, requeue (wrong answers), displayOptions
    glitter.js                 glitterBurst(el) — the 1-second correct-answer effect
  data/
    exams.js                   Kerala PSC exam list, grouped by level; status "live" | "soon". An exam may have `subjects`
                               (HSA): each subject is its own exam id with its own bank; findExam / findParentExam look them up
    banks.js                   one entry per exam with a question bank (name, short, syllabusRef, topics, papers);
                               an exam opens at /exams/<id> only if it is "live" AND in banks.js
    <exam>/topics.js, <exam>/questions.js   per-exam syllabus topics and paper list (ldc/ is the first)
    ldc/topics.js              LDC syllabus topics + marks (official syllabus 503/2023, 504/2023)
    ldc/questions.js           imports each paper from ldc/pyq/ and lists them in `papers` (kind "ldc" | "other")
    ldc/pyq/<exam>-YYYY-NNN.js one generated module per official paper (schema in §7), e.g. ldc-2023-034, pc-2023-127
  components/
    layout/  Navbar.jsx, Footer.jsx
    sections/ Hero.jsx, ExamList.jsx
    ui/      Button.jsx, Container.jsx, SectionHeading.jsx
    quiz/    SessionSummary.jsx
  pages/
    Home.jsx                   /            Hero + ExamList
    TopicSelect.jsx            /exams/:examId   topic picker (shows SubjectSelect for an exam with subjects)
    SubjectSelect.jsx          subject list for an exam with subjects (HSA); live subjects link to /exams/<subject id>
    Practice.jsx               /exams/:examId/practice/:topicId   (topicId "all" = mixed)
```

**Rule:** All copy lists and questions live in `src/data/`. Components handle layout, state and animation.

---

## 4. Design system

### Colours (`@theme` tokens, sampled from the logo)
| Token | Value | Use |
|---|---|---|
| `bg` | `#F6F7F7` | Page background |
| `surface` | `#FFFFFF` | Cards |
| `ink` | `#0E1B24` | Headings, main text |
| `muted` | `#5B6B76` | Body copy, captions |
| `line` | `#E3E7EA` | Borders |
| `brand` / `brand-deep` / `brand-soft` | `#045E89` / `#03476A` / `#E7F0F5` | Logo blue: buttons, live cards, links |
| `lume` / `lume-soft` | `#E8CF1F` / `#FBF3C4` | Logo yellow: small highlights, marks badges, glow |
| `correct` / `correct-soft` | `#1F9D6B` / `#DCF3E8` | Correct answer / correct answer shown after a wrong pick |
| `wrong` / `wrong-soft` | `#D9473F` / `#FBE4E2` | Wrong answer |

Green and red appear **only** for answer feedback.

### Typography
- Headings: `Geist` 600, letter-spacing −0.02em
- Body: `Inter` 400/500
- Malayalam: `Noto Sans Malayalam` (fallback in both stacks). Any Malayalam text gets `lang="ml"` (taller line-height).
- Hindi: `Noto Sans Devanagari` (fallback in both stacks). Hindi questions get `lang="hi"` (same line-height as Malayalam); `build.mjs` sets it for Devanagari text. Sanskrit questions get `lang="sa"` (config `devanagariLang`), with the same font and line-height.
- Arabic: `Noto Sans Arabic` (fallback in both stacks). Arabic questions get `lang="ar"`, which sets `unicode-bidi: plaintext`, so each line runs in the direction of its first letter (Arabic lines right to left, English option labels left to right). Arabic lines that start with "(i)" or a digit carry a right-to-left mark (U+200F) so they stay right to left.

### Layout
- Max width 1200px (practice page 760px), 16px side gutter on mobile
- Radius tokens: `--radius-chip` 12px, `--radius-card` 20px, `--radius-panel` 28px
- One soft shadow: `shadow-soft`
- Mobile-first; no horizontal scroll at 375px

---

## 5. Animation rules (GSAP + Lenis)

1. Plugins are registered once in `lib/gsap.js`. Import GSAP only from there.
2. Lenis runs on `gsap.ticker`, and `lenis.on('scroll', ScrollTrigger.update)`. It is off when reduced motion is set.
3. All GSAP code goes inside `useGSAP(() => …, { scope: ref })`. Use `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` for anything decorative.
4. Animate `transform` and `opacity` only (SplitText masks use `overflow: clip`).
5. Set start states in GSAP (`from`, `fromTo`, `set`), never in CSS, so content shows without JS.
6. Eases: `power3.out` default, `expo.out` for big reveals. Scrubbed motion: `ease: "none"`, `scrub: 0.6`.

### Animation per component
| Component | Animation |
|---|---|
| `Navbar` | Fades down on load. Stays pinned at the top (client request, 2026-12-08). Frosted background after 40px. Links: logo (home) and "Exams" (/#exams). |
| `Hero` | Eyebrow fades in → headline lines slide up out of masks (SplitText) → subline and buttons rise → yellow glow grows and then pulses slowly → three question cards rise in (the card group sits at 75% opacity). Cards drift up at different speeds on scroll (scrub). One button, "See all exams": it glides to the exam list (Home scrolls on every /#exams navigation, keyed on `location.key`). |
| `SectionHeading` | Shared "Lume reveal": eyebrow fades, title lines slide up from masks, subtitle rises. Triggers at `top 85%`, once. |
| `ExamList` | Exam cards reveal in batches (`ScrollTrigger.batch`): fade + rise + scale 0.97 → 1. Live card lifts on hover. |
| `TopicSelect` | "All topics" panel rises in; topic cards reveal in batches. |
| `Practice` | Each new question card slides in from the right; options rise in with a stagger. Progress bar grows with `scaleX`. |
| Correct answer | Option turns green with a ✓, pulses (scale 1.03), and **glitter bursts out of it for 1 second** (`glitterBurst`: 34 yellow/green/blue stars and dots). Then the next question loads. |
| Wrong answer | Picked option turns red and shakes. Correct option turns light green. **No popup:** after 1.8 s the next question loads on its own (`WRONG_PAUSE_MS`). |
| `SessionSummary` | Items rise in with a stagger; the "right the first time" number counts up. |

Reduced motion: no glitter, shake, slide or Lenis. Colours still show.

---

## 6. Practice rules (LDC)

1. Home → exam list. Only LDC is clickable.
2. LDC → topic picker. Topics and marks follow the official syllabus (Cat. 503/2023, 504/2023). There is also "All topics, mixed".
3. Every question has 4 options. Options are shuffled each time a question is shown, unless the question has `fixedOrder: true`.
4. **Correct:** green + glitter for 1 second, then the next question.
5. **Wrong:** clicked option red, correct option light green for 1.8 seconds, then the next question. No popup (removed at the client's request). Screen readers hear the correct answer through the status line.
6. **Wrong questions come back:** a missed question is put back into the queue 3–5 questions later (random, `quizQueue.requeue`). It keeps coming back until it is answered correctly. If fewer questions remain, it goes to the end.
7. The session ends when every question has been answered correctly once. The summary shows "right the first time", "needed another try" and a revise list.
8. Keyboard: 1–4 or A–D to answer.

### LDC syllabus topics (official, total 100 marks)
History 5 · Geography 5 · Economics 5 · Indian Constitution 5 · Kerala: Governance & Administration 5 · Biology & Public Health 6 · Physics 3 · Chemistry 3 · Arts, Sports, Literature & Culture 5 · Computer Basics 3 · Important Acts 5 · **Current Affairs 20** · Simple Arithmetic, Mental Ability & Reasoning 10 · General English 10 · Regional Language (Malayalam) 10.

---

## 7. Question bank

### Schema (`src/data/ldc/pyq/*.js`)
```js
{
  id: "ldc-2023-034-q023",          // <exam prefix>-<year>-<paper no.>-q<question no.> (ldc, vfa, pc, fro, bfo …)
  // question text may contain "\n" for numbered statements; the UI uses whitespace-pre-line
  topic: "history",                 // a topic id from topics.js
  lang: "ml",                       // "ml" | "en"
  question: "…",
  options: ["…", "…", "…", "…"],    // exactly 4
  answer: 2,                        // index of the correct option
  fixedOrder: false,                // true if options must not be shuffled
  source: {
    type: "pyq",                    // "pyq" | "sample"
    exam: "LDC",                    // shown in the question badge: "<exam> <year> · <paperCode> · Q<qNo>"
    category: "503/2023", paperCode: "109/2024", date: "2024-08-17",
    districts: ["Kollam", "Kannur"], booklet: "A", qNo: 23,
    keyType: "final",               // "final" | "provisional"
    paperUrl: "<official question paper PDF>",
    keyUrl: "<official Kerala PSC answer key PDF>"
  },
  factCheck: { status: "verified", checkedOn: "YYYY-MM-DD", note: "…", sources: ["…"] } // required for current affairs
}
```

### Collection rules
- Collect LDC papers from **2010 onwards**.
- **Other PSC exams** from the same period may be used too, but only their questions that fall under an LDC syllabus topic. Exam-specific sections (police law, forestry, fire service, first aid technique …) and "current holder of post X" questions are left out. These papers are `kind: "other"` in `questions.js`; their questions are labelled with their own exam name, never as LDC.
- Each answer must match the **official Kerala PSC answer key** for the same booklet code: the final key where the PSC published one, otherwise the provisional key (recorded in `keyType`). Questions the PSC deleted ("X") are left out.
- Also left out: questions whose maths symbols or fractions don't survive text extraction, and questions that need a picture or an underlined word. Each module's header lists what was left out and why.
- Process with `scripts/pyq/` (see its README). It converts the PSC's legacy ASCII Malayalam font to Unicode. Every paper is reviewed by hand against the PDF; per-paper topic maps, text fixes and exclusions live in `scripts/pyq/papers/<code>.config.json`.
- **Current affairs:** only from the newest papers (2024 onwards), and only after a fact check. `questionBank.js` hides any current-affairs question without `factCheck.status: "verified"`, and any current-affairs PYQ dated before 2024.
- The 60 preview sample questions were removed once real PYQs arrived. If samples are ever used again (`source.type: "sample"`) they are labelled "Sample question". Never label a sample as a PYQ.

### Where the data stands (2026-12-06)
- **Loaded: 491 PYQs** from six official papers (booklet A).
  - LDC papers (provisional keys; no final keys found on keralapsc.gov.in):
    - `ldc-2017-069.js`: LD Clerk, Thiruvananthapuram & Malappuram, 17 Jun 2017 (069/2017). 88 of 100.
    - `ldc-2023-034.js`: Jr Assistant / Clerk / LDC, SSLC-level Main Exam, 6 May 2023 (034/2023). 88 of 100.
  - Other PSC exams, LDC-syllabus questions only (final keys):
    - `vfa-2023-036.js`: Village Field Assistant etc., SSLC-level Main Exam, 11 May 2023 (036/2023). 86 of 100.
    - `pc-2023-127.js`: Police Constable (APB), 22 Jul 2023 (127/2023). 71 of 100 (police law, IPC/CrPC/Evidence Act left out).
    - `fro-2023-244.js`: Fire & Rescue Officer (Trainee), 23 Dec 2023 (244/2023). 78 of 100 (fire-service / first-aid section left out).
    - `bfo-2024-027.js`: Beat Forest Officer, 24 Feb 2024 (027/2024). 80 of 100 (forestry section left out).
- **Current Affairs has 5 questions**, all from 027/2024, each fact-checked (sources in each question's `factCheck`).
- All configs: `scripts/pyq/papers/*.config.json`. Ordinals are written "44-ആം" (a vowel sign after a hyphen renders as a dotted circle); `build.mjs` does this.
- More candidate papers on `keralapsc.gov.in/index.php/answerkey_omrexams` (paper + key, text layer): LDC prelims 106/2022, 202/2023, 224/2023, 233/2023, 013/2024, 044/2024; 10th/+2/degree-level common prelims 2021–2025; LGS; Office Attendant; CEO. Some 2024–25 papers (170/2024 LGS, 017/2025 10th prelims) use font encodings `convert.mjs` does not handle yet.
- The 2014–2016 "previous question papers" page holds scans only (needs OCR).
- Arithmetic is thin because many fraction/exponent questions don't extract cleanly.
- The official LDC 2024 papers are category 503/2023, Malayalam medium: 094/2024 (27 Jul), 109/2024 (17 Aug, Kollam & Kannur), 117/2024 (31 Aug, Pathanamthitta/Thrissur/Kasaragod), 128/2024 (28 Sep, Kottayam & Kozhikode), 133/2024 (5 Oct, Ernakulam & Wayanad), 140/2024 (19 Oct, Idukki & Malappuram).
- keralapsc.gov.in publishes the **final answer keys** for these papers (the text can be extracted), but **not the question booklets**. The question text is available only as third-party Google Drive PDFs (pscpdfbanks.in), which are likely scans, so Malayalam OCR and manual checking are needed.
- Papers from 2011 to 2021 mostly have the same problem: 2011–2014 booklets were not found on the official site; 117/2021 is a scan (needs OCR); for 095/2017 only the key was found.
- Next steps: the client supplies the missing booklets as PDFs → run `scripts/pyq` (OCR first if scanned) → match to the official key → fact-check current affairs (2024+ papers only) → add the module to `questions.js`.

### LGS (Last Grade Servants), added 2026-12-07
- Topics: `src/data/lgs/topics.js`, from the official detailed syllabus (Cat. 66/2022): 10 topics × 10 marks in three parts (GK, current affairs & Kerala renaissance · general science · arithmetic & mental ability). LGS has no English or Malayalam language section.
- **Loaded: 326 PYQs**, booklet A, final keys, all kind `"own"`:
  - `lgs-2024-019.js`: University LGS main exam, 7 Feb 2024 (019/2024, Cat. 697/2022). 78 of 100. Its questions are labelled "University LGS".
  - `lgs-2024-151.js`: LGS (Various), Kollam/Palakkad/Wayanad/Kasaragod, 2 Nov 2024 (151/2024, Cat. 535/2023). 90 of 100.
  - `lgs-2024-165.js`: LGS (Various), Pathanamthitta/Idukki/Malappuram/Kannur, 23 Nov 2024 (165/2024). 80 of 100.
  - `lgs-2024-174.js`: LGS (Various), Alappuzha/Ernakulam/Kozhikode, 7 Dec 2024 (174/2024). 78 of 100.
- **Reused from the LDC bank: 215 questions** (`src/data/lgs/fromLdcBank.js`). Every LDC-bank question that fits the LGS syllabus is re-filed under an LGS topic by id. The question data is not copied; the papers become kind `"other"` and keep their own exam name in the badge. Not reused: ancient/medieval/world history, world and physical geography, local-body and court procedure, Kerala schemes, literature and arts, acts other than human rights / RTI, economics, computer, English, Malayalam, interest, geometry, progressions. When a paper is added to the LDC bank, check its questions against the LGS syllabus too and add the ones that fit to `fromLdcBank.js`. The reverse also applies: LGS papers may hold LDC-syllabus questions.
- Total: **541**. Current Affairs: 53 (48 from LGS papers, fact-checked on 2026-12-07, plus the 5 from 027/2024 that were already fact-checked).
- Left out (listed in each module header): questions about current office-holders, topics outside the LGS syllabus (economics, literature, sociology …), unreadable maths, PSC-deleted questions.
- Not usable yet: 117/2025 (LGS 2025) uses a font encoding `convert.mjs` does not handle; 122/2021 is a scan (needs OCR). Newer 2026 papers (066/2026, 072/2026, 073/2026, 080/2026) are listed on the PSC answer-key page and could be added later.
- Watch out: the 165/2024 and 174/2024 PDFs on the PSC site were easy to mix up; check the page footer ("165/24-M A") against the key before parsing.

### 10th Level Preliminary Exam, added 2026-12-07
- Exam id `10th-prelims`; data in `src/data/tenth/` (a folder name can't start with a digit in an import name).
- Topics: `tenth/topics.js`. Kerala PSC's detailed syllabus for SSLC-level posts (Store Keeper / Attender Gr II, Cat. 377/2024 etc.) has the same sections and marks as the LGS syllabus, so the topic ids match `lgs/topics.js`.
- **Own papers: 359 PYQs**, booklet A, final keys, badge "10th Prelims":
  - `p10-2024-185.js`: Up to 10th Level Common Prelims, 28 Dec 2024 (185/2024, Cat. 134/2023 etc.). 93 of 100.
  - `p10-2025-005.js`: same exam, 11 Jan 2025 (005/2025). 87 of 100.
  - `p10-2026-066.js`: SSLC-level prelims for LGS, Storeman, LDC etc., 18 Jul 2026 (066/2026, Cat. 423/2025 etc.). 89 of 100.
  - `p10-2026-073.js`: same exam, 1 Aug 2026 (073/2026). 90 of 100.
- **Reused: the whole LGS bank (541)** as kind `"other"` (`tenth/questions.js`), because the syllabus is the same. New LGS questions therefore show up here too.
- Current Affairs: 86 (33 from the four papers, fact-checked 2026-12-07, plus the 53 LGS ones).
- Left out (listed in each module header): current office-holders, world geography / international organisations / ancient history, literature, arts and cinema, unreadable maths and isotope notation, two awards/schemes that could not be fact-checked (066 Q5 Odakkuzhal 2025; 005 Q59 "Koottu", which is Kerala Police's cyber-safety programme, not its de-addiction one).
- Not usable yet: 072/2026 and 080/2026 (same Latin-extended font as 170/2024), 011/2025 (SHREE-MAL7, no text layer), 017/2025 (unsupported font). Older candidates on the PSC listing: 2022 series (053, 060, 068, 071, 076, 077/2022) and 2021 series (029–032, 084/2021).
- Pipeline notes: `convert.mjs` now maps the newer font build's Þ (ച; Þÿ = ച്ച), î (ഞ്ഞ), ù (ഹ്മ), í (ഝ), Ý (ഞ), å (ൽക്ക). `build.mjs` also strips the footer form "05/25 A -4-".

### Village Field Assistant, added 2026-12-07
- Exam id `vfa`; data in `src/data/vfa/`.
- Topics: Kerala PSC's detailed syllabus for VFA in the Revenue Department (Cat. 049/2024 and 571/2025) has exactly the LDC sections and marks, so `vfa/topics.js` reuses the LDC topic ids (`ldc/topics.js`).
- **Own papers: 366 PYQs**, booklet A, badge "Village Field Assistant":
  - `ldc/pyq/vfa-2023-036.js`: SSLC-level Main Exam, 11 May 2023 (036/2023). 86 of 100 (already in the LDC bank as "other"; "own" here).
  - `vfa/pyq/vfa-2025-032.js`: VFA, Cat. 049/2024, 28 Apr 2025 (032/2025, final key). 89 of 100.
  - `vfa/pyq/vfa-2026-085.js`: VFA, Cat. 571/2025, TVM/PTA/IDK/MLP/WYD, 19 Sep 2026 (085/2026, final key). 92 of 100.
  - `vfa/pyq/vfa-2026-094.js`: VFA, Cat. 571/2025, KLM/EKM/PKD/KNR, 31 Oct 2026 (094/2026, **provisional** key; swap in the final key when the PSC publishes it). 99 of 100.
- **Reused: the rest of the LDC bank (405)** as kind `"other"` (`vfa/questions.js`), because the syllabus is the same.
- Current Affairs: 29 (24 from 032/2025, 085/2026 and 094/2026, fact-checked 2026-12-07, plus the 5 from 027/2024).
- Left out (listed in each module header): current office-holders, chemical formulae whose subscripts were lost, unreadable maths, one Assertion–Reason layout, and three items that could not be fact-checked as worded (032 Q41 Men5CV "made by" Nigeria; 032 Q45 public-transport list with no year; 085 Q33 blockchain on Ente Bhoomi, which is only announced as a plan).
- Not usable yet: 092/2026 (VFA, 17 Oct 2026, ALP/KTM/TSR/KKD/KZD, provisional key) uses embedded fonts g_d0_f3/g_d0_f4 with a different glyph order; `convert.mjs` output is garbled. The 2017 VFA papers (129, 134, 137/2017) have no PDF on the PSC site.
- Not done: the new VFA papers fit the LDC syllabus and partly the LGS/10th syllabus; they are not yet added to the LDC bank or `lgs/fromLdcBank.js`.
- Pipeline notes: configs may now list `joins` ("ലംഘി|ക്കുന്നതും") for words split across a PDF line break; `build.mjs` joins those without a space. Garbled ASCII table headers (e.g. "SqLYU" = രോഗം) and dropped en dashes ("ഇന്ത്യശ്രീലങ്ക") are fixed per question in `fixes`.

### Beat Forest Officer, added 2026-12-07
- Exam id `bfo`; data in `src/data/bfo/`.
- Topics: `bfo/topics.js`, from Kerala PSC's detailed syllabus for Beat Forest Officer (Forest Department). Parts I–V reuse the LDC topic ids with BFO marks (Constitution 8, Kerala governance 3, Biology 4, Arts 4, Current Affairs 10 …); there is no Computer or Important Acts section. Part VI · Special Topics (20 marks): `forest` 6, `wildlife` 7, `forest-conservation` 5 (Indian Forest Act, Wildlife Protection Act, Forest Conservation Act, Projects Tiger/Elephant …), `it-act` 2 (IT Act 2000 sections 43–77B).
- **Own papers: 374 PYQs**, booklet A, final keys, badge "Beat Forest Officer":
  - `bfo-2023-035.js`: 9 May 2023 (035/2023, Cat. 303–305/2022, 556–563/2022). 89 of 100.
  - `bfo-2024-027.js`: 24 Feb 2024 (027/2024, Cat. 226–234/2023). 92 of 100. Built from `027_2024_bfo.config.json` with BFO topics and the forestry section included; the LDC bank keeps its own 80-question `ldc/pyq/bfo-2024-027.js` (same ids).
  - `bfo-2025-172.js`: 20 Dec 2025 (172/2025, Cat. 211–214/2025, 250–253/2025). 97 of 100.
  - `bfo-2026-044.js`: 6 May 2026 (044/2026, Cat. 431–435/2025, 856–859/2025). 96 of 100.
- **Reused: 385 questions** from the other LDC-bank papers as kind `"other"` (`bfo/questions.js` keeps only questions whose topic is in the BFO topic list, so LDC-bank Computer and Important Acts questions are dropped).
- Current Affairs: 15 (5 each from 027/2024, 172/2025 and 044/2026, fact-checked; 035/2023 current affairs left out as pre-2024). RTI and wetland questions are filed under Kerala governance (the BFO syllabus lists commissions and wetland conservation there).
- Left out (listed in each module header): current office-holders (NITI vice-chair, CIC, CJI, ECI national icon), 2023 current affairs, one underlined-word question, 044 Q18 (2025 Women's World Cup "most wickets": Kapp holds the all-time record, Deepti Sharma topped 2025), unreadable maths, PSC-deleted questions.
- Not done: the GK, English and Malayalam questions of 035/2023, 172/2025 and 044/2026 fit the LDC syllabus but are not yet added to the LDC bank (or checked for `lgs/fromLdcBank.js`).
- Not usable yet: 086/2022 (booklet download timed out twice) and 021/2022 (scan, needs OCR). The 2016–2018 English-medium BFO papers have no PDF links.
- Pipeline notes: some 035/2023 text was set in a second font that `convert.mjs` garbles; those lines were retyped in `fixes` from the rendered page. To see a page, render it with pdfjs + `@napi-rs/canvas` using `disableFontFace: true` (the scratch `render.mjs`); the Read tool can't render PDFs here (no poppler), and the browser pane downloads PDFs instead of showing them. In 172/2025 and 044/2026 the glyph "Á" is "ത്ന".

### Firefighter (Fireman), added 2026-12-07
- Exam id `fireman`; data in `src/data/fireman/`. Kerala PSC now calls the post **Fire and Rescue Officer (Trainee)**; there is also **Woman Fire and Rescue Officer (Trainee)**, which has the same syllabus. Fire & Rescue Officer (Driver) is a different post and is not included.
- Topics: `fireman/topics.js`, from Kerala PSC's detailed syllabus for Fire & Rescue Officer (Trainee) (`2025-01/Fireman Fire & Rescue.pdf`). Parts I–V are the same as BFO (LDC topic ids, same marks; no Computer or Important Acts). Part VI · Special Topics (20 marks): `fire` 9 (combustion, fire triangle, heat, flash/ignition point, MSDS, extinction methods, extinguishers, PASS), `first-aid` 9 (human body, CPR/AED, choking, wounds, bleeding, burns, fractures, snake bite), `it-act` 2.
- **Own papers: 551 PYQs**, booklet A, final keys, modules in `fireman/pyq/` (ids `fro-<year>-<code>`):
  - `fro-2022-018.js`: Fireman / Firewoman (Trainee), 13 Mar 2022 (018/2022). 84 of 100. Badge "Fireman".
  - `fro-2023-048.js`: Fire & Rescue Officer (+2 Level Main 2022), 29 May 2023 (048/2023). 92 of 100. (The booklet shows "M" for the medium; the key's column A matches it.)
  - `fro-2023-244.js`: Fire & Rescue Officer (Trainee), 23 Dec 2023 (244/2023). 88 of 100. Built from `244_2023_fireman.config.json` with the fire / first-aid section included; the LDC bank keeps its own 78-question `ldc/pyq/fro-2023-244.js` (same ids).
  - `fro-2024-020.js`: Woman Fire & Rescue Officer, 10 Feb 2024 (020/2024). 95 of 100.
  - `fro-2025-084.js`: Woman FRO / Fireman Gr II, 12 Jul 2025 (084/2025). 95 of 100.
  - `fro-2025-167.js`: Woman FRO, 6 Dec 2025 (167/2025). 97 of 100.
- **Reused: 861 questions** as kind `"other"` (`fireman/questions.js`): the LDC bank (except 244/2023), the VFA own papers (032/2025, 085/2026, 094/2026) and the BFO own papers (035/2023, 172/2025, 044/2026), keeping only questions whose topic is in the Fireman topic list (so LDC Computer / Acts and BFO forestry are dropped; BFO IT Act questions stay).
- Current Affairs: 52 (13 from 020/2024, 084/2025 and 167/2025, fact-checked 2026-12-07, plus 39 reused). The 2022–23 papers' current affairs are left out (pre-2024).
- Left out (listed in each module header): pre-2024 current affairs, office-holders (NSC chairman), dated rankings (wind power state, NITI 2021 index), MLA-constituency pairs, the number of constitutional amendments, unreadable maths/symbols, a Venn-diagram question, PSC-deleted questions.
- Not usable yet: 063/2026 (Woman FRO, 4 Jul 2026) uses a font `convert.mjs` cannot read (empty text). Older papers (110/2017 English, 192/2015 key only) not used.
- Pipeline notes: `build.mjs` configs may now list `replace` ([from, to] pairs applied to the whole paper, for glyphs `convert.mjs` leaves as ⟨…⟩: in 020/2024 ⟨†⟩ = പ്ല, ⟨‡⟩ = ബ്ല, ⟨ý⟩ = ബ്ദ, and its ഞ comes out as ഞ്ജ; in 048/2023 ⟨â⟩ = ര; in 084/2025 ⟨Á⟩ = ത്ന) and a per-question `fixes[n].fixedOrder`. Upper-case Roman list items ("II. …") now start a new line. The scratch config generator is `make_fireman_configs.mjs`; it also patches 018/2022 Q65, whose options parse.mjs missed. When rendering pages with `render.mjs`, the PDF page number equals the printed page number in these papers.
- Not done: the GK, English and Malayalam questions of the new Fireman papers fit the LDC syllabus but are not yet added to the LDC bank (or checked for `lgs/fromLdcBank.js`).

### 12th Level Preliminary Exam, added 2026-12-07
- Exam id `12th-prelims`; data in `src/data/twelfth/`. Kerala PSC calls it the **Plus Two Level Common Preliminary Examination**.
- Topics: `twelfth/topics.js`, from the PSC's detailed syllabus for the Plus Two Level Common Preliminary Examination 2022 (`inline-files/syllabus_plus_two_level_preliminary_exam_2022.pdf`). Part I has ten 5-mark sections: history, geography, `civics` (public administration, elections, RTI, human rights, consumer protection, welfare), economics, constitution, biology, `physical-science` (Physics & Chemistry), computer, arts/sports/literature, current affairs. Then arithmetic & mental ability 20, English 20, Malayalam 10. Ids match the LDC ids except `civics` and `physical-science`.
- **Own papers: 180 PYQs**, booklet A, final keys, badge "12th Prelims":
  - `p12-2022-080.js`: Stage I, 6 Aug 2022 (080/2022). 91 of 100.
  - `p12-2022-084.js`: Stage II, 27 Aug 2022 (084/2022). 89 of 100.
- **Reused: 1,362 questions** as kind `"other"` (`twelfth/questions.js`): the LDC bank (except its 244/2023 and 027/2024 builds), the VFA, BFO and Fireman own papers. Their topics are mapped with `REUSE_TOPIC` (Kerala governance and Important Acts → civics, Physics and Chemistry → physical-science, IT Act → computer); forestry, fire-service and first-aid questions are dropped.
- Current Affairs: 52, all reused and fact-checked. The 2022 papers' current affairs are left out (pre-2024).
- Left out (listed in each module header): 2022 current affairs (including a 2022 Commonwealth Games item and an army-chief question), PSC-deleted questions, three English questions that need the underlined word, and 084 Q14 (the key's "36 hours before polling begins" for the end of campaigning is disputable; the law says 48 hours before the poll closes).
- Not usable yet: 088/2022 (Stage III, 17 Sep 2022, final key `2022-11/088_2022m.pdf`) and 041/2021 (10 Apr 2021, revised final key) are scans, so they need OCR. 042/2021 (18 Apr 2021) has a final key (`2021-06/mal.pdf`) but no question paper online. No Plus Two common prelims appear on the PSC listing from Sep 2025 to Dec 2026, and none were found for 2023–25.
- Pipeline notes: in these papers `y്`/`yQ` = ങ്, and ⟨¸⟩ി = ഡി (ബ്ലഡി). `convert.mjs` turns ചിഹ്നങ്ങൾ into ചിത്രങ്ങൾ (080 Q100) and ഋതുക്കൾ into ഊതുക്കൾ (084 Q98), and drops hyphens in ഇ-ഗവേണൻസ്, ഇൻ-സിറ്റു and പാരിസ്ഥിതിക-ആരോഗ്യ; the fixes use U+2011 (a non-breaking hyphen) because `build.mjs` strips ASCII hyphens between Malayalam letters. Q64 and Q68 of 080/2022 were printed with inline options, so the scratch `make_12th_configs.mjs` writes a patched `080_2022.fixed.json`. In 084/2022 the PDF page number is the printed page number minus 2.

### Civil Police Officer, added 2026-12-07
- Exam id `cpo`; data in `src/data/cpo/`. Kerala PSC fills CPO posts through **Police Constable (Trainee), Armed Police Battalion** and **Woman Police Constable (Woman Police Battalion)**, so those papers are this exam's own papers (badge "Police Constable").
- Topics: `cpo/topics.js`, from the PSC's detailed syllabus for Police Constable (APB) & Woman Police Constable (`2025-01/Police Constable-corrected .pdf`). Parts I–V are the same as BFO / Fireman (LDC ids and marks; no Computer or Important Acts). Part VI · Special Topics (20 marks): `bns` 4, `bnss` 3, `bsa` 2, `kerala-police-act` 3, `ndps` 2, `pocso` 2, `it-act` 2, `rti` 2.
- **Own papers: 176 PYQs**, booklet A, final keys, modules in `cpo/pyq/`:
  - `pc-2026-058.js`: Police Constable (Trainee) APB / Woman Police Constable, 20 Jun 2026 (058/2026). 98 of 100.
  - `pc-2023-127.js`: Police Constable (APB), 22 Jul 2023 (127/2023). 78 of 100. Built from `127_2023_cpo.config.json` with the still-valid police-law questions (RTI, NDPS, IT Act, POCSO, Kerala Police Act) included; the LDC bank keeps its own build `ldc/pyq/pc-2023-127.js` (same ids).
- **Reused: 1,400 questions** as kind `"other"` (`cpo/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA, BFO, Fireman and 12th Prelims own papers, keeping only questions whose topic is in the CPO list. RTI and POCSO questions filed under Important Acts / civics / Kerala governance elsewhere are re-filed by id (`REFILE`). Computer, other acts, forestry, fire-service and first-aid questions are dropped; so are the 12th Prelims civics and Physics & Chemistry questions (not split by subject).
- Current Affairs: 55 (058 Q6, Q27, Q49, fact-checked 2026-12-07, plus 52 reused).
- Left out (listed in each module header): 058 Q38 (the question dates the INSAT-3DS launch to 17 Feb 2025; it was 2024), 058 Q75 (deleted by the PSC); in 127/2023 the IPC, CrPC and Evidence Act questions (replaced by BNS, BNSS and BSA on 1 July 2024), Q99 (key conflicts with the POCSO Act wording), 2022–23 current affairs and unreadable maths.
- Not usable yet: 066/2024 (Police Constable, 8 Jun 2024) and 039/2024 use the Latin-extended font `convert.mjs` cannot read; 088/2025 (Woman Police Constable, 19 Jul 2025) and 092/2025 (ASI Trainee / Police Constable, 26 Jul 2025) have no glyph text (need OCR); their final keys are saved. 035/2023 (Woman Police Constable, 23 May 2023): only the key PDF was found; it holds the question text, but the conjuncts extract as "�", so it would need OCR or retyping, and its police-law section is pre-BNS.
- Pipeline notes: in 058/2026 the English capital "I" extracts as "i" (fixed per question), ⟨Û⟩ = മ്ല, and superscripts / fractions were retyped from the rendered pages (10²³, 4ˣ, 16⅔). PDF page number = printed page number. The scratch config generator is `make_cpo_configs.mjs`.

### Civil Excise Officer, added 2026-12-08
- Exam id `ceo`; data in `src/data/ceo/`. Covers **Civil Excise Officer (Trainee)** and **Women Civil Excise Officer (Trainee)**, which share one syllabus.
- Topics: `ceo/topics.js`, from the PSC's detailed syllabus for Civil Excise Officer (`2025-01/Civil Excise Officer .pdf`). Parts I–V are the same as CPO (LDC ids and marks; no Computer or Important Acts). Part VI · Special Topics (20 marks): `abkari` 4 (Abkari Act), `ndps` 2, `distillery` 3 (Kerala Distillery & Warehouse Rules 1968), `foreign-liquor` 3 (Foreign Liquor Rules), `cotpa` 3, `anti-alcoholism` 3 (campaign against alcoholism, Vimukthi), `it-act` 2.
- **Own papers: 182 PYQs**, booklet A, final keys, modules in `ceo/pyq/`:
  - `ceo-2025-053.js`: Civil Excise Officer (Trainee) / Women CEO, 17 May 2025 (053/2025). 91 of 100. Badge "Civil Excise Officer".
  - `ceo-2026-011.js`: Women Civil Excise Officer (Trainee), Cat. 502/2023, 7 Feb 2026 (011/2026). 91 of 100. Badge "Women Civil Excise Officer".
- **Reused: 1,541 questions** as kind `"other"` (`ceo/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA, BFO, Fireman, 12th Prelims and CPO own papers, keeping only questions whose topic is in the CEO list (so Computer, Important Acts, civics, Physics & Chemistry of the 12th papers, forestry, fire-service, first-aid and the police-law topics other than NDPS and IT Act are dropped).
- Current Affairs: 58 (053 Q49, Q50 and 011 Q47, fact-checked 2026-12-08, plus 55 reused).
- Left out (listed in each module header): office-holders (053 Q6, Q27; 011 Q18), 053 Q90 (current licence fee), 011 Q6 (Independence Day statement that could not be fact-checked), 011 Q12 (GHI 2025 "worst country": sources name Burundi / Yemen, not the keyed answer), 011 Q27 (US party symbols, outside the syllabus), 011 Q30 (Keralolsavam vs Keraleeyam, wording disputable), 011 Q45 (dates Mission Sudarshan Chakra to 2005; it was announced in 2025), 011 Q54 (exponents lost), 011 Q55 (needs a figure).
- Not usable yet: 025/2024 (CEO, 2024) uses a Unicode-mapped Shree-Mal font that `convert.mjs` garbles; 051/2026 uses SHREE-MALX-0501 as a CIDFontType2 whose glyphs come out as private-use code points with no glyph names (final key saved; the same font blocks VFA 092/2026). `scripts/pyq/kartika.mjs` now has a glyph-ID table for SHREE-MALX-0501 (built for HSA Mathematics 101/2025, extended for HSA Malayalam 096/2025), so both papers may now be readable; not tried yet; 041/2023: only the key was found, no question paper on the listing.
- Pipeline notes: in both papers the English capitals "I" and "U" can extract as lowercase (fixed per question, e.g. 053 Q69 "Will", Q70 "UPI"); chemical formulae, superscripts, fractions and units (CO₂, [Cu(NH₃)₆]Cl₃, 10⁻³ M, cm², 2⁸) were retyped from the rendered pages. PDF page number = printed page number. The scratch config generator is `make_ceo_configs.mjs`.

### LD Typist, added 2026-12-08
- Exam id `ld-typist`; data in `src/data/typist/`. Covers LD Typist, Clerk Typist, Typist Clerk, Junior Typist and Typist Gr II, which share one syllabus.
- Topics: `typist/topics.js`, from the PSC's detailed syllabus for L D Typist / Computer Assistant / Stenographer / Instructor (Stenography) (`2025-08/LD_typist_.pdf`, Cat. 176/2024 etc.).
  - The syllabus gives marks per part only: GK & current affairs 10, computer word processing 40, typewriting 10, regional language 20, English 20.
  - Parts I and II are split into practice topics that show "Part of N marks" (`marksNote`; `TopicSelect` shows it when a topic has no `marks`):
    - Part I: `history`, `geography`, `economics` (Economy & Planning), `current-affairs`.
    - Part II: `computer` (Computer Basics, the LDC id), `ms-word`, `ms-excel`, `powerpoint`.
  - Then `typewriting` 10, `malayalam` 20, `english` 20.
- **Own papers: 277 PYQs**, booklet A, final keys, modules in `typist/pyq/` (ids `ldt-2023-<code>`), badge "LD Typist":
  - `ldt-2023-004.js`: LD Typist / Clerk Typist / Typist Clerk (NCC / Sainik Welfare and various), 19 Jan 2023 (004/2023). 94 of 100.
  - `ldt-2023-038.js`: Junior Typist / LD Typist / Typist Gr II, SSLC Level Main 2022, 16 May 2023 (038/2023). 94 of 100. Final key `2023-07/038_2023_m.pdf`; the provisional key had wrong answers (e.g. Q20 "Total" for word count).
  - `ldt-2023-148.js`: LD Typist / Clerk Typist / Computer Assistant Gr II etc., 12 Aug 2023 (148/2023). 89 of 100. Final key `2023-11/148_2023_m_slsx.pdf`.
- **Reused: 904 questions** as kind `"other"` (`typist/questions.js`):
  - Sources: the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), plus the VFA, BFO, Fireman, 12th Prelims, CPO and CEO own papers.
  - Only questions whose topic is in the LD Typist list are kept: history, geography, economics, current affairs, computer basics, English and Malayalam.
- Current Affairs: 58, all reused and fact-checked. The 2023 papers' current affairs are left out (pre-2024).
- Comprehension passages are kept: each passage question carries the passage in its own text ("Read the passage and answer the question." + passage + question).
- Left out (listed in each module header):
  - pre-2024 current affairs (004 Q8 Covid vaccine, 148 Q7 metro FM radio)
  - questions that need an underlined word or segment (004 Q65, Q66, Q85, Q94)
  - 148 Q62: the final key says both statements are true, but the passage says flowers attract insects
  - PSC-deleted questions
- Not usable yet:
  - 108/2024 (Steno-Typist / Clerk Typist / Typist Gr II / LD Typist / Confidential Assistant, 13 Aug 2024): only the final keys (`2024-09/108-24M.pdf`) are on the site, no question paper.
  - 50/2023/OL (Typist Clerk / LD Typist, Plus 2 level) was an online test with no paper.
  - No 2025–26 Typist papers were found.
- Pipeline notes:
  - `build.mjs` now also strips the footers "A -4- 04/23 – M" and "38/2023-M M". The old footer regex's leading `\d*` can eat a numeric option D before the footer (038 Q43, fixed per question).
  - In 004/2023 the converter garbles some letters, fixed per question: ഹ്ന comes out as ത്ര (Q93), ഝ as ഞ (Q87), ഞ as ഞ്ജ, and ഋ as ഊ.
  - Parse fixes: 004 Q2, Q61 and 148 Q53 are patched into `<code>.fixed.json` by the scratch `make_ldt_configs.mjs`, which also writes the configs.
  - PDF page number = printed page number in 004/2023.

### Village Extension Officer, added 2026-12-08
- Exam id `veo`; data in `src/data/veo/`. Kerala PSC calls the post **Village Extension Officer Gr II** (Rural Development).
- **No official syllabus:** Kerala PSC has not published a detailed VEO syllabus (syllabus listing, 2021/2022 filters and site search checked 2026-12-08). With the client's approval the topics follow the layout of the 2021 VEO main exam (136/2021):
  - Part I GK in the LDC sections (LDC topic ids, 50 questions), arithmetic 10, English 10, Malayalam 10, and Part V `rural-development` (Rural Development & Panchayati Raj) 20.
  - Badges show how many questions each topic had in that paper (`marksNote`, e.g. "5 Qs in 2021 exam"), not official marks. Current Affairs says "Asked within GK".
  - The topic page shows only the eyebrow and "Choose a topic" (the syllabus line and the paper-count notice were removed at the client's request, 2026-12-08), so the badges are the only hint that VEO topics follow the 2021 paper.
- **Own papers: 265 PYQs**, booklet A, final keys, modules in `veo/pyq/`, badge "Village Extension Officer":
  - `veo-2021-136.js`: VEO Gr II, SSLC Level Main Exam, 27 Dec 2021 (136/2021). 91 of 100.
  - `veo-2019-071.js`: VEO Gr II, 14 Dec 2019 (071/2019). 87 of 100.
  - `veo-2019-062.js`: VEO Gr II, 23 Nov 2019 (062/2019). 87 of 100.
  - The 2019 papers have no rural-development section (maths 20, GK, English 20, Malayalam), so all 20 rural-development questions come from 136/2021.
- **Reused: 1,737 questions** as kind `"other"` (`veo/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA own papers (except 036/2023), and the BFO, Fireman, CPO, CEO and LD Typist own papers, keeping only questions whose topic is in the VEO list. The 12th Prelims papers are not reused (their `civics` and `physical-science` topics don't map onto the LDC ids one to one).
- Current Affairs: 58, all reused and fact-checked. The 2019–21 papers' current affairs are left out (pre-2024).
- Left out (listed in each module header): office-holders (NITI vice-chair, State CIC, RBI governor), a current award amount (071 Q68), pre-2024 current affairs, questions that need an underlined word, unreadable maths.
- Not usable yet: 052/2019 (key only, no question paper found), 066/2019 (provisional key only). No VEO papers from 2022–26 were found on the PSC listing.
- Pipeline notes:
  - In 136/2021: ⟨†⟩ = പ്ല, ⟨‡⟩ = ബ്ല, ⟨ý⟩ = ബ്ദ, ⟨þ⟩ = സ്ല, ⟨œ⟩ = ്ധ (in `replace`), "ഇൻഡസ്രി്ടയൽ" = ഇൻഡസ്ട്രിയൽ, and ഞാ comes out as ഞ്ജാ.
  - In 071/2019 ഝ comes out as ഞ (Q30 ഝാറിയ, fixed per question). 062 Q57's options were patched into `062_2019.fixed.json`.
  - `build.mjs` also strips the 2019 page footer "62/2019-M A4".
  - The scratch config generator is `make_veo_configs.mjs`.

### Degree Level Preliminary Exam, added 2026-12-12
- Exam id `degree-prelims`; data in `src/data/degree/`. Kerala PSC calls it the **Degree Level Common Preliminary Examination**; the 2025 papers are titled **Graduate Level Preliminary Examination** (SI of Police, Range Forest Officer, Excise Inspector etc.). Badge "Degree Prelims".
- Topics: `degree/topics.js`, from the PSC's detailed syllabus for the Degree Level Common Preliminary Examination 2025 (`2025-01/degree_level_preliminary_revised_latest_.pdf`).
  - Part I: `history` 10, `geography` 5, `economics` 5, `civics` 5 (public administration, e-governance, RTI, Lokpal, elections, human rights, consumer protection, rural employment, welfare), `constitution` 5, `arts-culture` 10, `computer` 5, `science-tech` 5.
  - Then `maths-reasoning` 20, `english` 20, `malayalam` 10.
  - The syllabus lists "Current Affairs related to relevant topic" under every section, so `current-affairs` has no marks (`marksNote` "Within each section").
- **Own papers: 327 PYQs**, booklet A, final keys, modules in `degree/pyq/` (ids `dlp-<year>-<code>`):
  - `dlp-2024-047.js`: Common Prelims 2024, Degree Level Stage II, 25 May 2024 (047/2024). 87 of 100.
  - `dlp-2024-071.js`: Stage III, 15 Jun 2024 (071/2024). 79 of 100 (16 PSC-deleted).
  - `dlp-2025-056.js`: Graduate Level Prelims, 24 May 2025 (056/2025, Cat. 051/2024 etc.). 79 of 100.
  - `dlp-2025-072.js`: same exam, 28 Jun 2025 (072/2025). 82 of 100.
  - Q1–70 of every paper are printed twice (English page, then Malayalam page). The 2024 modules use the Malayalam text for Q1–70; the 2025 modules use the English text, because their Malayalam pages can't be read. Q71–90 are English and Q91–100 Malayalam in all four.
  - The 2025 papers' Malayalam section (Q91–100) is left out: 056/2025 uses a Latin-extended font `convert.mjs` garbles and 072/2025 has no text layer on those pages.
- **Reused: 2,285 questions** as kind `"other"` (`degree/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA own papers (except 036/2023), and the BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist and VEO own papers. Topics are mapped with `REUSE_TOPIC`: Kerala governance, Important Acts, RTI and VEO rural development → civics; biology, physics, chemistry and 12th physical-science → science-tech; IT Act and the Typist MS Office topics → computer. Forestry, fire-service, first-aid, police and excise law and typewriting are dropped.
- Current Affairs: 65 (047 Q15, Q39, Q50, 071 Q50 and 056 Q25, Q46, Q49, fact-checked 2026-12-12, plus 58 reused).
- Left out (listed in each module header): office-holders (047 Q9 Chhattisgarh CM, 071 Q40 Kalamandalam VC), 047 Q30 (latest census), 071 Q39 (the paper asks how India brought back the "national standard" from Israel), two disputable keys in 056 (Q60 tiles: 1,190 fit but the key says "None of these"; Q67: the digit 8 is written 20 times in 1–100, the key says 19), questions that need a figure, italics or an underlined word, lost fractions, roots and products, PSC-deleted questions.
- Not used yet: 075/2021 and 096/2021 (Stage I, II), 101/2022, 116/2022 and 127/2022 (Stage I–III), all Malayalam medium with final keys on the PSC listing; 048/2026 (English medium, provisional key only).
- Pipeline notes:
  - In the 2024 papers the converter lowercases the English capitals D, M and L (and "III" comes out as "Ill"/"lll", "II" as "ll"/"Il"); the scratch `make_degree_configs.mjs` fixes II/III in Q1–70 when it writes `<code>.fixed.json`, and the configs `replace` the other cases (ROm, GdP, mary …). Glyphs: ⟨þ⟩ = സ്ല, ⟨†⟩ = പ്ല, ⟨‡⟩ = ബ്ല, ⟨Á⟩ = ത്ന, and ഞാ comes out as ഞ്ജാ.
  - The 2025 English text splits ordinal superscripts onto their own lines ("1
st
August"); the generator joins them. Formulae and exponents were retyped (056 Q47, Q63; 072 Q60).
  - Patched records: 071 Q66 (start not found) and 072 Q20 (Assertion–Reason options) are written into the `.fixed.json`.
  - `build.mjs` now also strips the footers "47/24 a -7-", "71/24 – M a -11-" and a bare "A -4-".
  - The scratch `degree/splitlang.mjs` keeps one language's pages from the bilingual text and drops garbled ones.

### Secretariat Assistant, added 2026-12-12
- Exam id `secretariat-assistant`; data in `src/data/secasst/`. Kerala PSC's post is **Assistant / Assistant Auditor (Government Secretariat, KPSC etc.)**; the main exam has two papers. Badge "Secretariat Assistant".
- Topics: `secasst/topics.js`, from the PSC's detailed syllabus for the Secretariat / KPSC Assistant Main Examination (Paper I `2025-01/syllabus.pdf`, Paper II `2025-01/sec_asst_paper_ii___new.pdf`), two groups:
  - Paper I: history 7, geography 7, economics 7, `biology-health` 7, physics 7, chemistry 7, `arts-culture` 8, `sports` 3, computer 6, `maths-reasoning` 15, english 13, malayalam 13.
  - Paper II: `administration` 10, `management` 10, `constitution` 20 (Modules 3–4), `kerala-economy` 15, `kerala-model` 15, `environment` 10, `disaster-management` 10, `e-governance` 10 (includes the IT Act).
  - The syllabus has no current-affairs section, so there is no Current Affairs topic and reused current-affairs questions are dropped.
- **Own papers: 178 PYQs**, booklet A, final keys, modules in `secasst/pyq/`:
  - `sa-2025-122.js`: Paper I, 27 Sep 2025 (122/2025, Cat. 576/2024, 577/2024). 79 of 100.
  - `sa-2025-123.js`: Paper II, same day (123/2025). 99 of 100.
  - Paper I's Q1–74 and all of Paper II are printed twice (English page, then Malayalam page); the modules use the English text. Paper I's Malayalam section (Q88–100) has no readable text layer and is left out.
  - Paper I Q14 (Kannadippaya GI tag), Q31 (SpaDeX), Q51 (2025 National Games) and Q53 (India at Paris 2024) carry a `factCheck` (2026-12-12), although they are filed under their subject topics.
- **Reused: 2,417 questions** as kind `"other"` (`secasst/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA own papers (except 036/2023), and the BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO and Degree Prelims own papers. `REUSE_TOPIC` maps IT Act → e-governance, the Typist MS Office topics → computer and BFO wildlife / forest-conservation → environment. Dropped: current affairs, Kerala governance, Important Acts, civics, the mixed 12th / degree science topics, police and excise law, fire service, first aid, typewriting, rural development.
- Sports has only Paper I's 3 questions: reused sports questions sit inside other banks' `arts-culture` and are not split out.
- Left out (listed in each module header): unreadable maths in Paper I (Q60, Q61, Q64, Q66), PSC-deleted questions, and 123 Q54 (the key gives Kerala's 2025-26 fiscal deficit target as 3.4% of GSDP; PRS gives the budget estimate as 3.2%).
- Not used yet: 128/2022 (Assistant & Assistant/Auditor, Degree Level Main, revised final key `2023-01/128_2022m_revised.pdf`): the Malayalam booklet `2022-12/asst__malayalam_q_p__8_.pdf` is a scan (needs OCR).
- Pipeline notes: the scratch `make_secasst_configs.mjs` writes the configs and `<code>.fixed.json` (ordinal superscripts joined, unreadable Malayalam records dropped). 122 Q4's "defined the salt laws" is a typo for "defied"; Q78's "underlined word" is replaced by the word itself.

### University Assistant, added 2026-12-12
- Exam id `university-assistant`; data in `src/data/univ/`. Kerala PSC's post is **Assistant (Universities in Kerala)**. Badge "University Assistant".
- Topics: `univ/topics.js`, from the PSC's detailed syllabus for the Assistant in Universities in Kerala main exam (Cat. 486/2022, `2023-01/assistant___univdersities_in_kerala____main_exam_syllab.pdf`), the only one published:
  - Part I: the LDC ids with University Assistant marks (history, geography, economics, constitution, Kerala governance 5 each; life science, physics, chemistry 3 each; arts 5; computer 3), plus `education` 13 (Education Policy, Acts & Commissions: University / Secondary / Kothari / Knowledge commissions, UGC Act, NPE 1968/1986, POA 1992, Yashpal, NEP 2020). The LDC `important-acts` topic is not used.
  - Then current affairs 15, arithmetic & mental ability 10, English 10, Malayalam 10.
- **Own papers: 166 PYQs**, booklet A, final keys, modules in `univ/pyq/`:
  - `ua-2023-160.js`: Assistant (Universities in Kerala) Main Exam, 25 Aug 2023 (160/2023, Cat. 486/2022). 78 of 100.
  - `ua-2026-091.js`: Assistant (Universities in Kerala), 14 Oct 2026 (091/2026, Cat. 454/2025). 88 of 100.
  - Q1–80 are printed in English and Malayalam; the modules use the Malayalam text (`splitlang.mjs` with `BILINGUAL=80`).
- **Reused: 2,704 questions** as kind `"other"` (`univ/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA own papers (except 036/2023), and the BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree Prelims and Secretariat Assistant own papers. `REUSE_TOPIC` maps civics, RTI, rural development and the Secretariat Paper II administration / disaster management / e-governance / Kerala model topics → Kerala governance (this syllabus's Kerala governance section covers them), Kerala economy → economics, sports → arts-culture, IT Act and MS Office → computer. Dropped: other acts, police / excise / forest / fire-service law, first aid, typewriting, Paper II management and environment, and the mixed science topics.
- Education has only the 29 own-paper questions; no other bank has that section.
- Current Affairs: 70 (091 Q45, Q50, Q54, Q55, Q70, fact-checked 2026-12-12, plus 65 reused). 091 Q18 (VB-G RAM G Act, economics) and Q39 (SpaDeX, physics) also carry a `factCheck`. 160/2023's current affairs are left out (pre-2024).
- Left out (listed in each module header): pre-2024 current affairs; 160 Q21 (classical languages: 11 since Oct 2024, and two options list the same set), Q28 (animal-welfare acts, outside the syllabus), Q32 (table lost), Q42 (subscripts lost), Q97/Q99/Q100 (need the underlined word); 091 Q6 (2026 Jantar Mantar protest statements, not fact-checkable), Q25 (commission office-holders), Q35 (the key's El Niño "until February 2027" was WMO's September outlook; the December update says March 2027), Q40 (subscripts lost), Q49 (mSahajeevanam portal, not fact-checkable), Q74–76 and Q80 (roots / fractions lost); PSC-deleted questions.
- Not used yet: the Tamil and Kannada versions of both papers (same questions). The common prelims that also fed this post (031/2023, 037/2023, 047/2023, degree level 2023) are not in the Degree Prelims bank yet.
- Pipeline notes: the scratch `make_univ_configs.mjs` writes the configs and `<code>.fixed.json`. In both papers the option label "D)" extracts as "d)" and capitals D, M, L, Y come out lowercase (fixed per question: SNDP, GDP, NABARD, PM SVANidhi, DRDO, coding-decoding letters …); "&" stands for a hyphen in 091/2026 (1971&ലെ). 091 Q9 and Q21 (Assertion–Reason) were rebuilt as records. Glyphs in 091: ⟨†⟩ = പ്ല, ⟨‡⟩ = ബ്ല, ⟨ý⟩ = ബ്ദ, റെ⟨¸⟩ി = റെഡ്ഡി, ഞ്ജാ = ഞാ.

### Sub Inspector of Police, added 2026-12-12
- Exam id `si`; data in `src/data/si/`. Covers **Sub Inspector of Police (Trainee)** and **Armed Police Sub Inspector (Trainee)** (one main exam). Badge "Sub Inspector of Police".
- Topics: `si/topics.js`, from the PSC's detailed syllabus for the SI / Armed Police SI main exam (`2025-01/_SI_of_police_exam- Main syllabus.pdf`):
  - Part I: history 3, geography 3, economics 3, Kerala governance 5, `biology-health` 6 (Life Science & Public Health). Then current affairs 5, maths 10, English 10, Malayalam 10.
  - Part VI · Special Topics (45): `bns` 5, `bnss` 5, `bsa` 5, `rti` 3, `constitution` 7, `it-act` 3, `cyber` 7 (Basics of IT & Cyber Crimes), `psychology` 10. Ids match the CPO ids where they overlap.
- **Own papers: 239 PYQs**, booklet A, final keys, modules in `si/pyq/`:
  - `si-2025-109.js`: SI / Armed Police SI Main, 30 Aug 2025 (109/2025, Cat. 051/2024, 508–512/2024). 80 of 100. English text for Q1–90 (its Malayalam pages are garbled); the Malayalam section Q91–100 is lost. Its law questions are already BNS / BNSS / BSA.
  - `si-2024-127.js`: same exam, 26 Sep 2024 (127/2024, Cat. 572–576/2023). 83 of 100. Malayalam text.
  - `si-2023-158.js`: SI (Trainee) Main, 23 Aug 2023 (158/2023, Cat. 669–671/2022). 76 of 100. Malayalam text.
  - The 2023 and 2024 papers still asked IPC / CrPC questions; those are left out (repealed on 1 July 2024). Their IT Act, RTI, constitution, cyber and psychology questions are kept.
- **Reused: 2,317 questions** as kind `"other"` (`si/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA own papers (except 036/2023), and the BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree Prelims, Secretariat Assistant and University Assistant own papers. `REUSE_TOPIC` maps civics, rural development and the Secretariat Paper II administration / disaster management / e-governance / Kerala model topics → Kerala governance, Kerala economy → economics. Dropped: physics, chemistry, arts, computer basics, other acts, education, forestry, fire service, excise law, typewriting.
- Thin topics: BNS, BNSS and BSA have 8 each (109/2025 plus CPO 058/2026), cyber 19, psychology 27, RTI 11.
- Current Affairs: 72 (109 Q8 Axiom-4 and 127 Q25 World Health Day 2024, fact-checked 2026-12-12, plus 70 reused).
- Left out (listed in each module header): IPC / CrPC questions (127 Q36–45; 158 Q44–52, Q55, Q63); current affairs that could not be fact-checked (109 Q18 Climate Resilient Kerala Initiative, Q25 Nayanamritham 2.0; 127 Q8 Mackenzie river, Q18 human–wildlife conflict disaster); 158 Q4 (2023 current affairs); lost maths or subscripts (109 Q26, Q35; 158 Q26); 127 Q75 (text lost); bold / italic words (109 Q81, 127 Q90); PSC-deleted questions.
- Not used yet: 117/2022 (SI / Women SI Degree Level Main, 22 Nov 2022, paper `2022-11/qn-si-mlm.pdf`, final key `2022-12/117_2022m.pdf`) and 097/2023 (Armed Police SI, SR for ST only); both are pre-BNS, so only their non-law sections would be usable.
- Pipeline notes: the scratch `make_si_configs.mjs` writes the configs and `<code>.fixed.json`. 109 Q38 and 127 Q79 were rebuilt as records; 109 Q89's "idiom in bold" now names the idiom. In 127/2024 and 158/2023 the capitals D, M, L, Y extract lowercase (fixed per question: KERALA coding, IMEI / IMSI, DDoS, CDR, KSIDC …). Glyphs: ⟨†⟩ = പ്ല, ⟨‡⟩ = ബ്ല, ⟨˜⟩ = ശ്ല, ⟨Á⟩ = ത്ന.

### Company / Corporation / Board Assistant, added 2026-12-12
- Exam id `board-assistant`; data in `src/data/board/`. Covers Assistant-level posts in Government companies, corporations and boards (Junior Assistant, Cashier, Assistant Gr. II, Clerk, Time Keeper … in KSFE, KSEB, KMML, KELTRON etc.). Badge "Company / Board Assistant".
- Topics: `board/topics.js`, from the PSC's detailed syllabus for the Degree Level Main Examination 2022 for these posts (Cat. 26/2022, `inline-files/IV.  Jr. Asast, Cashier-KSFE.pdf`). It has exactly the LDC sections, so the LDC topic ids are used, with Kerala governance 10, Life Science & Public Health 6 and Current Affairs 15.
- **Own papers: 168 PYQs**, booklet A, modules in `board/pyq/`:
  - `ba-2023-060.js`: Degree Level Main 2022 for KSFE / KSEB / KMML / KELTRON etc., 6 Jun 2023 (060/2023, Cat. 026/2022, final key `2023-08/fky-060-2023-m.pdf`). 83 of 100. Malayalam text (Q1–80 are printed in both languages).
  - `ba-2026-102.js`: Junior Assistant / Assistant Gr. II / LD Clerk / Supervisor (Personnel) etc. in companies, 5 Dec 2026 (102/2026, Cat. 383/2025, 463/2025, 573/2025). **Provisional** key; swap in the final key when the PSC publishes it. 85 of 100. English text: its Malayalam pages have no readable text, so its Malayalam section (Q91–100) is lost.
- **Reused: 3,083 questions** as kind `"other"` (`board/questions.js`): the LDC bank (except its 127/2023, 244/2023 and 027/2024 builds), the VFA own papers (except 036/2023), and the BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree Prelims, Secretariat Assistant, University Assistant and Sub Inspector own papers. `REUSE_TOPIC` maps civics, rural development and the Secretariat Paper II administration / disaster management / e-governance / Kerala model topics → Kerala governance, RTI and POCSO → Important Acts, Kerala economy → economics, sports → arts-culture, IT Act, cyber and MS Office → computer. Dropped: police / excise / forest / fire-service law, first aid, typewriting, education, psychology, Secretariat management and environment, the mixed science topics.
- Current Affairs: 78 (102 Q24 Keralam renaming, Q30 Invest Kerala venue, Q35 ward count, Q52 Nasha Mukt Yuva, Q56 50th Vayalar Award, Q59 FIH World Cup hosts, fact-checked 2026-12-12, plus 72 reused). 102 Q56's English text misspells the winning novel as "Agneyakam"; it is corrected to *Aathreyakam* (R. Rajasree).
- Left out (listed in each module header): 060 Q6 (IMF MD), Q11 (pineapple research station: the real one, Vazhakulam, is not an option), Q12, Q17, Q18 (dated reports and rankings), Q24 (disputable money bill / finance bill key), Q40, Q48, Q52 (2022–23 current affairs), Q46 (superscripts lost), Q70 (2022 Lokayukta ordinance); 102 Q18 (BRICS CBAM concern, not fact-checkable as keyed), Q28 (Planning Board vice-chair), Q34 (dates the Kerala HC transgender-seats order to January 2026; it was Oct–Nov 2025), Q73, Q79 (maths lost); PSC-deleted questions.
- Not used: 119/2025 (Assistant Gr. II / Junior Assistant, Cat. 022/2024 etc.) has a 20-question programming section, so it belongs to a different syllabus; 041/2024 (KEL), 044/2024 and 061/2022 are single-company papers not checked yet.
- Pipeline notes: the scratch `make_ba_configs.mjs` writes the configs and `<code>.fixed.json`. In 060/2023 capitals D, M, L extract lowercase (fixed per question: SNDP, ADH, KFD, SDG3, IgA–IgM, HTML, RAM, DVD, PARAM …) and units were retyped (dm³, K⁻¹). 102 Q8, Q9 and Q50 were rebuilt as records; "`" stands for the rupee sign in 102/2026.

### LP / UP School Teacher, added 2026-12-12
- Exam id `lp-up`; data in `src/data/lpup/`. Covers **L P School Teacher** and **U P School Teacher** (Malayalam medium). Badges "LP School Teacher" / "UP School Teacher".
- Topics: `lpup/topics.js`. The PSC's detailed syllabi for LPST (Cat. 212/2023 etc., `2024-01/lp_school_teacher__syllabus.pdf`) and UPST (Cat. 707/2023, `2024-01/__up_school_teacher__syllabus.pdf`) have the same sections and marks, so one topic list serves both:
  - Part I: `history` 10; geography, economics, `constitution` (Political Science) and `sociology` share 5 marks ("Part of 5 marks").
  - Part II: physics 7, chemistry 7, `biology-health` 6.
  - Each of those five parts carries 2 marks of current affairs, so `current-affairs` has 10.
  - Then `maths-reasoning` 15, `pedagogy` 20 (Education & Child Psychology), english 10, malayalam 10. The English and Malayalam sections include the pedagogy of each language; those questions stay in their language topic.
- **Own papers: 442 PYQs**, booklet A, final keys, modules in `lpup/pyq/`:
  - `lp-2024-088.js`: LPST, 20 Jul 2024 (088/2024). 89 of 100.
  - `up-2024-080.js`: UPST, 6 Jul 2024 (080/2024). 88 of 100.
  - `up-2023-126.js`: UPST, 21 Jul 2023 (126/2023). 87 of 100.
  - `lp-2022-045.js`: LPST, 28 Apr 2022 (045/2022). 91 of 100.
  - `up-2022-042.js`: UPST, 23 Apr 2022 (042/2022). 87 of 100.
  - Comprehension passages are kept inside the question text (as for LD Typist).
- **Reused: 2,616 questions** as kind `"other"` (`lpup/questions.js`): the same chain as Board Assistant plus the Board Assistant own papers. `REUSE_TOPIC` maps University Assistant `education` and Sub Inspector `psychology` → pedagogy, Kerala economy → economics. Topics outside this syllabus are dropped (Kerala governance, acts, computer, arts, civics, mixed science, special topics).
- Thin topic: sociology has only the 4 own-paper questions.
- Current Affairs: 85 (088 Q27 XPoSat, Q28 Aditya-L1; 080 Q11 Pushpak RLV, Q12 Mission Divyastra, Q18 NGT fine on Kochi Corporation, Q19 Utkela airport, Q91 Kozhikode City of Literature, fact-checked 2026-12-12, plus 78 reused). 080 Q97 (Mayyazhippuzhayude Theerangalil, 50 years in 2024) carries a `factCheck` under Malayalam.
- Left out (listed in each module header): PSC-deleted questions; office-holders (088 Q12 ICHR chairman, 045 Q18 RBI governor); items that could not be fact-checked as worded (088 Q18 Preamble in textbooks, Q45 bird's eye chilli export); dated rankings or "newest" items (088 Q19, 080 Q44, 042 Q12 PISA, Q27, 045 Q28); pre-2024 current affairs (126 Q11, Q12, Q18, Q19; 045 Q11, Q12, Q19, Q37, Q44; 042 Q19, Q44); 042 Q2 (disputable key: pairs the Channar revolt with Ayyankali); questions that need a figure; lost maths, subscripts, ion charges and equations.
- Not used yet: English-medium and other-language LPST / UPST papers, and the 2025–26 series (not checked).
- Pipeline notes: the scratch `make_lp_configs.mjs` writes the configs and `<code>.fixed.json`; it sets `fixedOrder` automatically for options such as "all of the above", and puts authored question text (passages, rebuilt records) into `fixes` so its line breaks survive. Glyphs: ⟨‰⟩ = ബ്ബ, ⟨Û⟩ = മ്ല, ⟨ý⟩ = ബ്ദ, ⟨†⟩ = പ്ല, yQ = ങ്; 080 Q8 "SWാഴിക്കോട്" = കോഴിക്കോട്, Q15 "അധ|ക്ഷത" = അധ്യക്ഷത. Formulae and units were retyped (088 Q22 √(γp/ρ), Q31, Q36, Q59 cm²; 126 Q33; 042 Q32 10²³).

### High School Teacher (HSA), added 2026-12-13
- Exam id `hsa` has no bank of its own. Its entry in `exams.js` lists 12 `subjects` (Social Science, Natural Science, Physical Science, Mathematics, English, Malayalam, Hindi, Arabic, Sanskrit, Urdu, Tamil, Kannada, the subjects on the PSC's HSA syllabus page, `/syllabus1?tid=23`). `/exams/hsa` shows `SubjectSelect`. Each subject is its own exam (`hsa-<subject>`) with its own bank in `banks.js`; it is clickable once its status is "live" and its bank exists. The home card reads "X of 12 subjects · N questions". A subject's topic page has the breadcrumb Exams / High School Teacher (HSA) / subject.
- The PSC's HSA syllabi (`inline-files/hsa <subject>.pdf`, 2014) name the modules but give no marks.
- Urdu, Tamil and Kannada were skipped at the client's request (2026-12-14) and stay "soon". The only Urdu paper found (113/2021) sets its Urdu in FaizNastaliq ligature glyphs with no text mapping, so only its English Q1–20 could be read.

#### HSA Social Science
- Exam id `hsa-social-science`; data in `src/data/hsass/`. Badge "HSA Social Science".
- Topics: `hsass/topics.js`, from the syllabus `inline-files/hsa%20social_science.pdf`:
  - Part A: `renaissance` (Renaissance & freedom movement), `general-knowledge`, `current-affairs`, `pedagogy` (methodology of teaching).
  - Part B: `world-history`, `indian-kerala-history`, `economics`, `political-science`, `geography`.
  - Badges show how many questions each topic had in the 2022 paper (`marksNote`, as for VEO), because the syllabus has no marks.
- **Own papers: 120 PYQs**, booklet A, final keys, modules in `hsass/pyq/`:
  - `hss-2022-020.js`: HSA Social Science (Malayalam medium), 27 Mar 2022 (020/2022, Cat. 448/2019 etc.). 88 of 100. Q1–20 are English, Q21–100 Malayalam.
  - `hss-2025-141.js`: HST Social Science (Malayalam medium), 4 Nov 2025 (141/2025, Cat. 024/2025, 027/2025). 18 of the first 20; Q21–100 are in a Malayalam font `convert.mjs` cannot read.
  - `hss-2022-015.js`: HSA Social Science (Tamil medium), 15 Mar 2022 (015/2022). 14 of the English Q1–20 (badge "HSA Social Science (Tamil Medium)"); Q21–100 are Tamil.
- **Reused: 1,393 questions** as kind `"other"` (`hsass/questions.js`): the same chain as LP / UP plus the LP / UP own papers. `REUSE_TOPIC` maps history → Indian & Kerala history, constitution and civics → political science, arts-culture and sports → general knowledge, education and psychology → pedagogy, Kerala economy → economics.
- Thin topics: renaissance and world history have 10 questions each (own papers only).
- Current Affairs: 88 (141 Q8 2024 literary prizes, Q9 Mazagon Dock 18th Navratna, Q10 Nomadic Elephant 2024, fact-checked 2026-12-13, plus 85 reused). 141 Q4 (Shaili app, general knowledge) also carries a `factCheck`. 141 Q8's "Men Booker Prize" is corrected to "International Booker Prize".
- Left out (listed in each module header): PSC-deleted questions; 020 Q52, Q53 (rankings with no year), Q57 (IMR: the report year is ambiguous, 7 or 6), Q58 (GST slabs changed in Sep 2025), Q76 (disputable key); 141 Q7 (key accepts "NASA" for the ESA Zero Debris Charter); 015 Q4 ("Martin Luther King of India", a wording error), Q6, Q7, Q10, Q12 (pre-2024 current affairs), Q11 (not fact-checkable).
- Not used yet: the Malayalam pages of 141/2025 (need a glyph map for that font or OCR); 2016 papers 125–127/2016 (keys only).
- Pipeline notes: the scratch `make_hsa_ss_configs.mjs` writes the configs and `<code>.fixed.json`. In 020/2022 two options came out garbled and were retyped from the rendered page (Q32 ബുദ്ധമതം, Q50 ആഡംസ്മിത്ത്); its match tables (Q8, Q10) were rewritten as records with "1–(c), 2–(d) …" options. Ordinal superscripts ("42 nd") are joined.

#### HSA Natural Science
- Exam id `hsa-natural-science`; data in `src/data/hsans/`. Badge "HSA Natural Science".
- Topics: `hsans/topics.js`, from the syllabus `inline-files/hsa%20natural_science.pdf`:
  - Part A is the same as Social Science (same ids).
  - Zoology: `animal-diversity`, `animal-physiology` (physiology, biochemistry, development).
  - Botany: `plant-diversity` (microbes, fungi, lichens, plant pathology, bryophytes, pteridophytes, gymnosperms, palaeobotany), `plant-morphology` (morphology, systematics, economic botany, anatomy, embryology, crop improvement), `plant-physiology`.
  - Shared: `cell-genetics` (cell and molecular biology, genetics, biotechnology, immunology), `ecology-evolution` (ecology, evolution, zoogeography, conservation).
  - Badges show the 2022 paper's question counts (`marksNote`).
- **Own papers: 116 PYQs**, booklet A, final keys, modules in `hsans/pyq/`:
  - `hsn-2022-024.js`: HSA Natural Science (Malayalam medium), 22 Feb 2022 (024/2022). 91 of 100. Q1–20 English, Q21–100 Malayalam.
  - `hsn-2025-098.js`: HST Natural Science (Malayalam medium), 4 Aug 2025 (098/2025, Cat. 602/2024, 738/2024). 25 of the first 30; Q31–100 are in a Malayalam font `convert.mjs` cannot read.
- **Reused: 747 questions** as kind `"other"` (`hsans/questions.js`): the Social Science chain plus the HSA Social Science own papers (their Part A questions). `REUSE_TOPIC` maps biology-health → physiology; wildlife, forest, forest-conservation and environment → ecology & conservation; arts-culture and sports → general knowledge; education and psychology → pedagogy.
- Thin topics: the botany topics, animal diversity and cell-genetics come from the own papers only (4–29 questions each).
- Current Affairs: 88, all reused (the 2022 paper's are pre-2024; the 2025 paper's Q1–15 are GK and history).
- Left out (listed in each module header): PSC-deleted questions; 024 Q11–15 (2021 current affairs); 098 Q3 (keyed order puts the India League, 1928, before the Indian Association, 1876), Q5 (Ahmedabad "Azad Government", not fact-checkable), Q16 (disputable key on outcome-based learning).
- Not used yet: the Malayalam pages of 098/2025; the 2016–17 papers (135/2016, 137/2016, 130/2016, 102/2017: keys only).
- Pipeline notes: the scratch `make_hsa_ns_configs.mjs` writes the configs and `<code>.fixed.json`. In 024/2022 options such as "(C) (A) & (B)" stop `parse.mjs`, so the text is pre-processed to "A & B" and the generator restores "(A) & (B)" and sets `fixedOrder`. Q22 option D, Q59 (100°C) and Q68 (EcoRI sequences) were retyped from the rendered pages. `hsa/papers-list.txt` in the scratch folder lists the HSA papers and keys found for every subject.

#### HSA Physical Science
- Exam id `hsa-physical-science`; data in `src/data/hsaps/`. Badge "HSA Physical Science".
- Topics: `hsaps/topics.js`, from the syllabus `inline-files/hsa%20physical_science.pdf`:
  - Part A is the same as Social Science (same ids).
  - Physics: `mechanics` (Module I), `electricity-electronics` (II), `optics-thermal` (III), `modern-physics` (IV).
  - Chemistry: `chem-general-analytical` (V: spectroscopy, solid state, solutions, analytical, industrial, pollution), `inorganic` (VI), `physical-chemistry` (VII), `organic` (VIII).
  - `general-physics` and `general-chemistry` hold the school-level physics and chemistry questions reused from other exams (they are not split by module).
  - Badges show the 2025 paper's question counts (`marksNote`); there is no 2022 Physical Science paper online.
- **Own paper: 90 PYQs**, booklet A, final key, `hsaps/pyq/hsp-2025-099.js`: HST Physical Science (Malayalam medium), 6 Aug 2025 (099/2025, Cat. 605/2024, 739/2024). Q1–20 English, Q21–100 Malayalam.
- **Reused: 757 questions** as kind `"other"` (`hsaps/questions.js`): the Natural Science chain plus the Natural Science own papers. `REUSE_TOPIC` maps physics → general physics, chemistry → general chemistry, arts-culture and sports → general knowledge, education and psychology → pedagogy. The 12th Prelims `physical-science` and degree `science-tech` topics (mixed subjects) are dropped.
- Current Affairs: 88, all reused (the paper's Q11–15 are static GK; Q14 was deleted by the PSC).
- Left out (listed in the module header): 7 PSC-deleted questions; Q15 (Air Chief Marshal, office-holder); Q89 (key says nothing affects the equilibrium constant, but temperature does); Q96 (disputable 1,2-methyl-shift key).
- Pipeline notes:
  - The Malayalam pages use the Unicode font **Kartika** (CID and simple TrueType subsets, no glyph names, ToUnicode maps several glyphs to one letter). `scripts/pyq/kartika.mjs` reads glyph ids through a patched copy of the pdfjs worker it writes into `node_modules` and maps them with its `GID` table; each entry was checked against the drawn glyph.
  - It also reads the unread pages of HSA Natural Science 098/2025 with no gaps, and HSA Social Science 141/2025 with about 20 glyphs still unmapped; neither bank has been rebuilt with them yet.
  - Formulae, superscripts and subscripts were retyped from the rendered pages in the scratch `make_hsa_ps_configs.mjs` (Q26–27, Q35–39, Q41, Q45, Q51–100 as needed). Hyphens in Malayalam words use U+2011.

#### HSA Mathematics
- Exam id `hsa-maths`; data in `src/data/hsamaths/`. Badge "HSA Mathematics".
- Topics: `hsamaths/topics.js`, from the syllabus `inline-files/hsa%20mathematics.pdf`:
  - Part A is the same as Social Science (same ids).
  - Algebra, calculus & analysis: `sets-functions` (Module I: sets, relations, functions, equations, induction, permutations and combinations, trigonometry, geometry), `numbers-matrices` (II), `calculus` (III, with conic sections), `analysis` (IV: real analysis, sequences and series, complex numbers), `vectors-de` (V).
  - Statistics & probability: `statistics-probability` (VI), `distributions` (VII: random variables, distributions, correlation, regression), `inference` (VIII: sampling, estimation, testing).
  - `general-maths` holds the arithmetic and mental-ability questions reused from other exams.
  - Badges show the 2025 paper's question counts (`marksNote`).
- **Own papers: 183 PYQs**, booklet A, final keys, modules in `hsamaths/pyq/`:
  - `hsm-2025-101.js`: HST Mathematics (Malayalam medium), 8 Aug 2025 (101/2025, Cat. 550–554/2024, 599/2024, 600/2024). 94 of 100. Q1–43 English, Q44–100 Malayalam.
  - `hsm-2022-013.js`: HSA Mathematics (Malayalam medium), 25 Mar 2022 (013/2022; the key gives no category number). 89 of 100. Q1–20 English, Q21–100 Malayalam.
  - Matrices are written row by row ("the matrix A with rows (1, 4), (2, 3)"), because the quiz shows plain text.
- **Reused: 939 questions** as kind `"other"` (`hsamaths/questions.js`): the Physical Science chain plus the Physical Science own paper. `REUSE_TOPIC` maps maths, maths-reasoning and arithmetic → general maths, arts-culture and sports → general knowledge, education and psychology → pedagogy.
- Thin topics: the Part B topics come from the own papers only (12–29 questions each).
- Current Affairs: 91 (101 Q8 2025 G7 summit, Q10 tennis / Madison Keys, Q14 Axiom-4, fact-checked 2026-12-13, plus 88 reused).
- Left out (listed in each module header): PSC-deleted questions (013 Q2, Q26, Q59, Q82; 101 Q44, Q63, Q64, Q66, Q68); 013 Q5, Q6, Q13 (2021 current affairs), Q9 (Youth Development Index 2020 rank); disputable keys: 013 Q18 (two options are not essay-test traits), Q20 ("interpret a graph" keyed as Analyse), Q72 (F(X) is uniform, i.e. Beta(1, 1), but the key says "none of these"); 101 Q46 (option D is blank in the printed paper).
- Pipeline notes:
  - 101/2025's Malayalam pages use **SHREE-MALX-0501** (a CIDFontType2 with no glyph names). `kartika.mjs` now holds a second glyph table for it (`SHREE`) and picks the table by font name; gid 173 is the ligature യ്ക്ക.
  - 013/2022 is in the legacy ASCII font (`convert.mjs`); its formulae were set in an equation font that extracts as junk, and "സൃ" stands for ങ് (ഫങ്ഷൻ, സാംപ്ലിങ്).
  - Formulae, matrices and piecewise functions were retyped from the rendered pages in the scratch `make_hsa_maths_configs.mjs`, which also writes the configs and `<code>.fixed.json` (013 Q52 rebuilt as a record).

#### HSA English
- Exam id `hsa-english`; data in `src/data/hsaeng/`. Badge "HSA English".
- Topics: `hsaeng/topics.js`, from the syllabus `inline-files/hsa%20english1.pdf` (the URL ends in "english1"; "hsa english.pdf" is a 404):
  - Part A is the same as Social Science (same ids).
  - Literature: `poetry`, `drama`, `prose-fiction`, `criticism` (Modules 1–4).
  - Language & teaching: `linguistics` (5: linguistics, phonetics, history of English), `usage` (6), `grammar` (7), `english-teaching` (8).
  - `general-english` holds the English-section questions reused from other exams.
  - Badges show the 2025 paper's question counts (`marksNote`).
- **Own papers: 185 PYQs**, booklet A, final keys, both English medium with a clean text layer, modules in `hsaeng/pyq/`:
  - `hse-2025-106.js`: HST English, Cat. 603/2024, 20 Aug 2025 (106/2025). 94 of 100.
  - `hse-2022-069.js`: High School Teacher English, 15 Jun 2022 (069/2022; the listing gives no category number). 91 of 100.
- **Reused: 1,075 questions** as kind `"other"` (`hsaeng/questions.js`): the Mathematics chain plus the Mathematics own papers. `REUSE_TOPIC` maps english → general English, arts-culture and sports → general knowledge, education and psychology → pedagogy.
- Thin topics: the Part B topics come from the own papers only (14–23 questions each).
- Current Affairs: 92 (106 Q14 Glasgow 2026 Commonwealth Games, fact-checked 2026-12-13 and reworded "hosted", plus 91 reused).
- Left out (listed in each module header): PSC-deleted questions (106 Q1, Q11, Q12, Q74; 069 Q38, Q59, Q61, Q69, Q75, Q94); 106 Q15 (ISRO's "latest" mission), Q79 (key "allusion" does not fit "a long ___ on climate change"); 069 Q10 (PARAKH, 2022 current affairs), Q14 (El Salvador and crypto, 2021), Q71 (both "boasted of" and "boasted about" are correct).
- Pipeline notes: the scratch `make_hsa_eng_configs.mjs` writes the configs and `<code>.fixed.json`. It strips the footers ("069/2022 4 A", "A 5 069/2022") from options but keeps "____" blanks in question text. 069 Q81's IPA "ʃ" was lost in extraction and is retyped (kwestʃən).

#### HSA Malayalam
- Exam id `hsa-malayalam`; data in `src/data/hsamal/`. Badge "HSA Malayalam".
- Topics: `hsamal/topics.js`, from the syllabus `inline-files/hsa%20malayalam.pdf` (set in an ML-TT font; read through the legacy glyph names):
  - Part A is the same as Social Science (same ids).
  - Literature: `poetry` (I), `fiction` (II: novel and short story), `prose` (III: autobiography, biography, travel and scientific writing), `criticism` (IV: Malayalam criticism, Western and Indian poetics).
  - Language, media & culture: `linguistics` (V: linguistics, history of the language, grammar), `media` (VI), `performing-arts` (VII: Kathakali, Thullal, drama, cinema), `culture-folklore` (VIII).
  - `general-malayalam` holds the Malayalam-section questions reused from other exams.
  - Badges show the 2025 paper's question counts (`marksNote`).
- **Own papers: 184 PYQs**, booklet A, final keys, Malayalam medium, modules in `hsamal/pyq/`:
  - `hsml-2025-096.js`: HST Malayalam, Cat. 476/2024, 601/2024, 1 Aug 2025 (096/2025). 90 of 100. Set in SHREE-MALX-0501, read with `kartika.mjs`.
  - `hsml-2024-077.js`: Part Time HST Malayalam / HST Malayalam by transfer, Cat. 444/2023, 501/2023, 597/2023, 28 Jun 2024 (077/2024). 94 of 100. Legacy ASCII font (`convert.mjs`).
- **Reused: 973 questions** as kind `"other"` (`hsamal/questions.js`): the English chain plus the English own papers, but only their Part A questions (HSA English's `poetry`, `criticism` and `linguistics` ids are English literature). `REUSE_TOPIC` maps malayalam → general Malayalam, arts-culture and sports → general knowledge, education and psychology → pedagogy.
- Thin topics: the Part B topics come from the own papers only (14–21 questions each).
- Current Affairs: 95 (077 Q10 Mission Divyastra, Q11 Goldman Prize 2024, Q12 Nobel Peace Prize 2023, fact-checked 2026-12-13, plus 92 reused). The 2025 paper's current-affairs items are filed under general knowledge.
- Left out (listed in each module header): PSC-deleted questions (096 Q2, Q4, Q49, Q61, Q89, Q96; 077 Q35); 096 Q10 (Tour de France statement not fact-checkable), Q18 (option misprinted), Q23 (two options name the same book), Q77 (calls reversal and recognition kinds of hamartia); 077 Q2 (two wrong statements), Q15 (mass vs weight on the Moon), Q69 (disputable phonetics key), Q79 (TV in India began 15 Sep 1959, not 1 Sep), Q93 (SJPS is dated 1907 in most sources, key 1905).
- Not used yet: 072/2022 (PT HSA / HSA Malayalam, 21 Jun 2022, final key `2022-07/key_4.pdf`): the booklet `2022-06/question_paper__pthsa_malayalam.pdf` is a scan (needs OCR); 138/2015 (key only).
- Pipeline notes: `kartika.mjs`'s SHREE table now covers the conjuncts of 096/2025 (ഘ, ഠ, ഢ, ശ്ര, ക്ത, ന്ദ, ദ്ധ, ശ്ശ, ഞ്ജ, ജ്ഞ, ഗ്ന …, checked against the rendered pages); gids 183, 184, 185 are the subjoined ്ന, ്പ, ്മ and go in its `post` table; ഒൗ is normalised to ഔ. The paper spells വൈജ്ഞാനിക as വൈഞ്ജാനിക once (fixed by `replace`). The scratch `make_hsa_ml_configs.mjs` writes the configs and `<code>.fixed.json`; it turns the papers' ‘‘…’’ / ""…'' into “…” and "…' / ʻ…ʼ into ‘…’, and fixes 077 Q23 (ദക്ഷയാഗം, രാജരത്നാവലീയം) and Q64 (Daniel Jones).

#### HSA Hindi
- Exam id `hsa-hindi`; data in `src/data/hsahin/`. Badge "HSA Hindi".
- Topics: `hsahin/topics.js`, from the syllabus `inline-files/hsa%20hindi1.pdf`:
  - Part A is the same as Social Science (same ids).
  - Hindi literature: `early-medieval` (I: Adikal, Bhakti, Riti), `renaissance-lit` (II: Bharatendu and Dwivedi periods), `modern-lit` (III: Chhayavad to 2000, Hindi literature in Kerala).
  - Language, poetics & functional Hindi: `language-history` (IV), `grammar` (V), `poetics` (VI), `functional-hindi` (VII: Raj Bhasha, terminology, journalism).
  - Module VIII (teaching Hindi) has no block of its own in either paper; the teaching questions sit in Part A's `pedagogy`.
  - Badges show the 2025 paper's question counts (`marksNote`).
- **Own papers: 187 PYQs**, booklet A, final keys, modules in `hsahin/pyq/`. Q1–15 or Q1–20 are English, the rest Hindi:
  - `hshi-2025-100.js`: Part Time HST / HST Hindi, Cat. 081/2024, 249/2024, 604/2024, 619/2024, 737/2024, 796/2024, 7 Aug 2025 (100/2025). 94 of 100. Set in Shree-DevX-0001, read with `kartika.mjs`.
  - `hshi-2022-040.js`: Part Time HSA / HST Hindi, Cat. 422/2019, 562/2021, 13 Apr 2022 (040/2022, final key `2022-05/fni%20key%20pthsa.pdf`). 93 of 100. Set in the legacy ASCII font SHREE-DEV-0708, read with `devconvert.mjs`.
- **Reused: 610 questions** as kind `"other"` (`hsahin/questions.js`): the Malayalam chain plus the Malayalam own papers; the HSA English and Malayalam papers give only their Part A questions. No other bank has a Hindi section, so Part B comes from the own papers only (18–26 questions per topic). `REUSE_TOPIC` maps arts-culture and sports → general knowledge, education and psychology → pedagogy.
- Current Affairs: 96 (100 Q4 Nobel Prizes 2023, fact-checked 2026-12-13, plus 95 reused).
- Left out (listed in each module header): PSC-deleted questions (100 Q42, Q66, Q76; 040 Q42, Q63, Q79, Q100); 100 Q9 (Chandrayaan-3 objectives: statement iii is not one of ISRO's), Q12 (two identical options), Q79 (keys the adjective खुश as an abstract noun); 040 Q10, Q15 (2021 current affairs), Q12 (assembly with no opposition, dated).
- Not used yet: 128/2023 (PT HST / HST Hindi, 24 Jul 2023): only the final key `2023-09/128_2023_slsx.pdf` is listed, no question paper.
- Pipeline notes:
  - `scripts/pyq/devconvert.mjs` converts SHREE-DEV-0708 (ASCII Devanagari) runs to Unicode: it moves the pre-base ि ({, p, [ and the िं glyph q) after its cluster and the reph (©, and u = र्+ी, } = र्+े, ª = र्+ण्) before its syllable; half forms followed by the bar m become full letters. Checked against the rendered pages.
  - `kartika.mjs` has a third table, `DEVX`, for Shree-DevX-0001 (built from a sheet of the embedded glyphs): gids 63/166/167 are the pre-base ि and 130 (with 125, 187, 286) the reph, which `reorderDev()` moves into Unicode order; digits are gids 417–426. Glyph 211 (भ्र) is followed by a stray ्र, fixed by `replace`.
  - The scratch `make_hsa_hi_configs.mjs` writes the configs and `<code>.fixed.json`; verse quotations go into the config `fixes` so their line breaks survive. Printed typos fixed by `replace`: कान्यकुब्ज (100 Q37), आत्मा, जासूसी, नाम, शुद्धाद्वैत, हैं (040). 100 Q72's underlined word is named (‘पर’).

#### HSA Arabic
- Exam id `hsa-arabic`; data in `src/data/hsaarb/`. Badge "HSA Arabic".
- Topics: `hsaarb/topics.js`, from the syllabus `inline-files/hsa%20arabic.pdf`:
  - Part A is the same as Social Science (same ids).
  - Part B module titles are set in a legacy Arabic font that does not extract, so the topics follow the module order as the 2024 paper uses it.
  - Language & literature: `grammar` (nahw and sarf), `rhetoric` (balagha, prosody, criticism), `literature-history`, `indian-arabic` (Arabic literature in India and Kerala).
  - Teaching, translation & comprehension: `arabic-teaching` (methods, curriculum, evaluation), `translation`, `comprehension`.
  - Badges show the 2024 paper's question counts (`marksNote`).
- **Own papers: 127 PYQs**, booklet A, final keys, modules in `hsaarb/pyq/`:
  - `hsar-2024-033.js`: HST (Arabic), Cat. 457/2023 etc., 3 Apr 2024 (033/2024, key `2024-05/033_2024_slsx-4.pdf`). 97 of 100. Q1–15 English, Q16–100 Arabic. Read with `kartika.mjs --rtl`.
  - `hsar-2023-115.js`: HST / Part Time HST (Arabic), Cat. 550/2022 etc., 13 Jul 2023 (115/2023). 14 of the English Q1–15; the Arabic pages (Q16–100) are drawn as outlines with no text.
  - `hsar-2021-116.js`: Part Time HST (Arabic), 19 Nov 2021 (116/2021, final key `2021-12/fky-116-21.pdf`). 16 of the English Q1–20; its Arabic (Q21–100) is fully vocalised and the vowel marks cannot be placed reliably, which the grammar questions depend on.
  - The 033 reading passages (Q94–96, Q97–100) are written into each question; Q88 (match the poets with their countries) was rebuilt as a record.
- **Reused: 647 questions** as kind `"other"` (`hsaarb/questions.js`): the Hindi chain plus the Hindi own papers; the HSA English, Malayalam and Hindi papers give only their Part A questions. No other bank has an Arabic section, so Part B comes from 033/2024 only (10–14 questions per topic). `REUSE_TOPIC` maps arts-culture and sports → general knowledge, education and psychology → pedagogy.
- Current Affairs: 96, all reused (033's Part A has no current affairs that can be kept).
- Left out (listed in each module header): PSC-deleted questions (033 Q7, Q81; 115 Q30, Q98; 116 Q3, Q92); office-holders (033 Q9 Election Commissioner, 115 Q6 tourism minister); 116 Q6, Q9 (2021 current affairs), Q15 (disputable key: two of the four Digital India / Stand-Up India statements are correct, the key says none).
- Pipeline notes:
  - 033/2024's Arabic is set in **AlQalamQuranMajeedWeb**, a full TrueType font with no glyph names and no Unicode cmap. `kartika.mjs` has an `ARABIC` table (glyph id → base letter, harakat, digits, kashida pieces; built from glyph sheets and checked against the rendered pages). The patched worker (`pdf.worker.glyphs2.mjs`) also keeps AlQalam glyphs on code 32, which pdfjs otherwise drops as spaces.
  - `node kartika.mjs paper.pdf --rtl` groups items into lines, orders Arabic items right to left, reverses each item's letters (digit runs keep their order), attaches the zero-width harakat to the nearest word, and puts a space between Arabic items only where the gap is wider than 6 units. A few words still split at non-joining letters or shadda; the config `replace` joins them (مرفوع, المشروع, الحُجّاج …).
  - The scratch `make_hsa_ar_configs.mjs` writes the configs and `<code>.fixed.json`; it turns the papers' ’’…‘‘ into «…» for Arabic (“…” for English), adds the right-to-left marks, and puts list questions into the config `fixes` so their line breaks survive. 115/2023's lowercase capitals (delhi, mumbai, mandela …) are fixed by `replace`.

#### HSA Sanskrit
- Exam id `hsa-sanskrit`; data in `src/data/hsasan/`. Badge "HSA Sanskrit".
- Topics: `hsasan/topics.js`, from the syllabus `inline-files/hsa%20sanskrit.pdf`:
  - Part A is the same as Social Science (same ids).
  - Sastras & Vyakarana: `vyakarana-sandhi` (VII: samjna and sandhi), `vyakarana-samasa` (VIII: karaka and samasa), `nyaya` (II: Tarkasamgraha, Muktavali), `vedanta` (VI: Vedantasara, Bhagavadgita), `jyotisa` (I: Brhajjataka).
  - Sahitya: `kavya-nataka` (III: Kumarasambhava V, Sakuntala, Balaramayana), `poetics` (IV: vrtta, alankara, Kavyaprakasa, dramaturgy), `literature-history` (V).
  - Badges show the 2022 paper's question counts (`marksNote`).
- **Own paper: 93 PYQs**, booklet A, final key, `hsasan/pyq/hssa-2022-014.js`: Part Time HSA / HSA (Sanskrit), 16 Mar 2022 (014/2022, paper `2022-03/qp_1.pdf`, key `2022-03/fky-014_2022.pdf`). Q1–20 English, Q21–100 Sanskrit. It is the only HSA Sanskrit paper found on the PSC listing.
- **Reused: 695 questions** as kind `"other"` (`hsasan/questions.js`): the Arabic chain plus the Arabic own papers; the HSA English, Malayalam, Hindi and Arabic papers give only their Part A questions. No other bank has a Sanskrit section, so Part B comes from 014/2022 only (4–19 questions per topic). `REUSE_TOPIC` maps arts-culture and sports → general knowledge, education and psychology → pedagogy.
- Current Affairs: 96, all reused (the paper's current affairs are from 2021).
- Left out (listed in the module header): office-holders (Q8 Lokpal chairperson, Q14 KSEB chairman); 2021 current affairs (Q9, Q10, Q11, Q15); Q85 (the printed line «पावतिः एष सान्वयः» is garbled and could not be matched to its verse). The PSC deleted no questions.
- Pipeline notes:
  - The Sanskrit is set in **SHREE-DEV7-0708E** and read with `devconvert.mjs`. Its map now also has the glyphs this paper uses: ‘ म, ¶ य, … ः, “ ङ्ग, » ख्, Ä ञ्, # ञ्च्, L ङ, @ ऽ (avagraha), ³ क्, œ श्व, ä भ्, ¹ क्व, x ु, £ reph + ै. Halant followed by a vowel sign is dropped (्ो → े). The Hindi 040/2022 output is unchanged.
  - In this paper ª is the reph with anusvara (र्ं), which the map reads as reph + ण्; the four words it occurs in are fixed by `replace` (मुर्व्यां, अर्धं, पुत्रार्थं, यज्ञकर्मं). ’ = फ.
  - Printed typos fixed by `replace` (checked against the rendered pages): ऋग्वेदात्, प्रगृह्यम्, रौद्ररसस्य, मृच्छकटिकम्, हनुमानब्धिमतरत्, ब्रह्मास्मि, श्रीधरस्य, समस्यते, रूपं.
  - The scratch `make_hsa_sa_configs.mjs` writes the config and `014_2022.fixed.json` (Q12–13 option A rebuilt, Q7 ordinal joined).

### Staff Nurse, added 2026-12-14
- Exam id `staff-nurse`; data in `src/data/nurse/`. Covers **Staff Nurse Gr II** and **Nurse Gr II** (Health Services, Homoeopathy, Medical Education) and **Junior Male Nurse** (Insurance Medical Services). Badge "Staff Nurse".
- Topics: `nurse/topics.js`, from the PSC's detailed syllabus for Staff Nurse Gr II / Nurse Gr II (Cat. 202/2024 etc., `inline-files/Staff%20Nurse%20Gr.II__0.pdf`; the 2023 syllabus `inline-files/Staff%20Nurse%20Gr-II.pdf` has the same modules). "Questions based on GNM", English medium, ten modules of 10 marks:
  - Modules I–II (Behavioural Sciences) are split into `anatomy`, `microbiology`, `psychology` and `sociology` ("Part of 10 marks").
  - Then `fundamentals` (with first aid), `community-health` (with nutrition), `medical-surgical`, `mental-health`, `child-health`, `midwifery` (with gynaecology), `education-research`, `administration` (professional trends, ward management), 10 each.
- **Own papers: 386 PYQs**, booklet A, English medium, modules in `nurse/pyq/`:
  - `sn-2025-087.js`: Staff Nurse Gr II / Nurse Gr II, Cat. 202/2024 etc., 18 Jul 2025 (087/2025, final key `2025-08/final_key_staff_nurse_grii.pdf`). 97 of 100.
  - `sn-2024-045.js`: Staff Nurse Gr II / Junior Male Nurse, Cat. 273/2023 etc., 29 Apr 2024 (045/2024, final key `2024-06/045_2024.pdf`). 96 of 100.
  - `sn-2023-222.js`: Staff Nurse Gr II (Health Services), Cat. 066/2023, 160/2023, 9 Nov 2023 (222/2023). **Provisional** key; no final key was found on the PSC site. 96 of 100.
  - `sn-2021-132.js`: Staff Nurse Gr II (Medical Education), Cat. 213/2021, 19 Dec 2021 (132/2021). **Provisional** key; no final key was found. 97 of 100.
- **Reused: none.** The whole syllabus is nursing and no other bank has a nursing section.
- No current affairs (the syllabus has none).
- Left out (listed in each module header): PSC-deleted questions (087 Q77, Q97; 045 Q22); disputable keys: 087 Q95 (line vs formal organization), 045 Q27 (touching the drape edge is also a breach), Q45 (exposure is also part of the primary survey), Q81 (the description fits a symposium, key says panel discussion), 222 Q18 (formalistic school statements), Q73 (Apgar band), Q74 (corticosteroids do not prevent preterm labour), Q86 (observer participation), 132 Q32 (pupillary reflex tests both II and III), Q61 (no option matches the weight formulas), Q82 (commanding is one of Fayol's elements).
- Not used yet: 018/2018 (Medical Education, provisional key; the paper link is under `/pscnew/`), 6/2015/OL, 52/2023/OL and 038/2021 (keys only, no question paper; the /OL ones were online tests).
- Pipeline notes: the scratch `make_sn_configs.mjs` writes the configs and `<code>.fixed.json`; `sn/prep.cjs` turns the "a) / B)" option labels into "(A)". In 087/2025 and 045/2024 capitals (A, C, D, L, M, Y) extract lowercase, so the generator restores first letters of questions, options and list items and replaces the mid-sentence cases (RNA, GCS, ILR, ADHD, POSDCORB, AYUSH, MacConkey …). Subscripts and symbols were retyped from the rendered pages (087 Q24 E₃M₅V₄, Q27 and Q48 HCO₃⁻; 045 Q1, Q3 ions; 222 Q23 ABG; 132 Q41 m², Q54 H₁N₁, Q66 ≥). Printed typos fixed: Thematic Apperception Test, Levetiracetam, Nezelof, Wiskott–Aldrich, Blalock–Taussig, Ritodrine, Infundibulum, Ampulla, MSAFP, praevia, arteriosus, foetus, Operant, Streptomyces venezuelae. 087 Q89–90 and 045 Q18 were rebuilt as records. The 222 and 132 list questions drop the "(iv) All of the above" item, which repeats option D.

### Junior Health Inspector, added 2026-12-14
- Exam id `jhi`; data in `src/data/jhi/`. Covers **Junior Health Inspector Gr II** (Health Services, Medical Education, Panchayat) and the Public Health Inspector Gr II posts that sat 030/2025. Badge "Junior Health Inspector".
- Topics: `jhi/topics.js`, from the PSC's detailed syllabus for Junior Health Inspector Gr II (Health Services): ten units of 10 marks. The Medical Education / Panchayat syllabus (Cat. 133/2021, 86/2021) lists the same subjects without marks.
  - Units I–III: `anatomy`, `nutrition-microbiology` (nutrition, hygiene, basic pharmacology, microbiology), `first-aid` (with disaster and disability management).
  - Units IV–VI: `communicable` (with national health programmes and policy), `public-health` (primary health care, JHI duties, records, family welfare, health statistics, population education), `sanitation`.
  - Units VII–X: `communication` (health education), `management-law` (management, Public Health Act, local government, project preparation), `behavioural` (sociology, psychology, mental health), `ncd` (with biomedical waste, palliative and geriatric care).
- **Own papers: 368 PYQs**, English medium, modules in `jhi/pyq/`:
  - `jhi-2026-054.js`: JHI Gr II (Health Services), Cat. 166/2025, 167/2025, 855/2025, online test, 7 Apr 2026 (054/2026/OL). 96 of 100. The final key `2026-04/54-2026.pdf` carries the question text, so it is both paper and key.
  - `jhi-2025-030.js`: JHI Gr II / PHI Gr II, Cat. 089/2024 etc., 25 Apr 2025 (030/2025, booklet A, final key `2025-05/junior_health_inspector_final_key-1.pdf`). 93 of 100.
  - `jhi-2021-090.js`: JHI Gr II, Cat. 306/2020, 443–452/2020, 23 Jul 2021 (090/2021, booklet A, final key). 89 of 100.
  - `jhi-2021-011.js`: JHI Gr II, Cat. 172–175/2019, 421/2019, 12 Jan 2021 (011/2021, booklet A). **Provisional** key; no final key was found. 90 of 100.
- **Reused: 130 questions** as kind `"other"` (`jhi/questions.js`): the Staff Nurse own papers' anatomy, microbiology (→ nutrition-microbiology), psychology and sociology (→ behavioural) questions, and the Fireman own papers' first-aid questions. Staff Nurse community health is not reused (it spans several JHI units).
- No current-affairs topic (the syllabus has none). 030 Q52 (World Health Day 2023 theme) and Q70 (Eat Right Kerala app, June 2023) carry a `factCheck` (2026-12-14).
- Left out (listed in each module header): PSC-deleted questions (030 Q32, Q46; 090 Q33, Q37, Q43, Q45, Q50); pre-2024 current affairs (090 Q70; 011 Q20, Q49, Q78); dated items (090 Q39 "lastly introduced" vaccine; 011 Q28 disaster-reduction day); 090 Q9 (options printed twice), Q92 (Lorentz formula lost); disputable keys: 054 Q41 (no contraceptive is ~100%), Q79, Q85, Q89 (split personality); 030 Q41 ("father of public health" keyed Cholera), Q42 ("Bohr Committee 1980"), Q56 (not fact-checkable), Q71, Q77; 090 Q73, Q75; 011 Q29, Q44, Q57, Q62, Q76, Q80.
- Not used yet: 142/2023/OL (provisional key only); 215/2015 and 135/2013 (keys only, no question paper).
- Pipeline notes: the scratch `make_jhi_configs.mjs` writes the configs and `<code>.fixed.json`, and puts every question's text into the config `fixes` (wrapped lines joined, list items kept), because `build.mjs` does not split 011/2021's bare "I / II / III" statement lists. In 030/2025 capitals extract lowercase (as in Staff Nurse 087/2025); the generator capitalises first letters except roman list references ("i and ii only") and replaces the rest (CD4, ELISA, DALY, NI-KSHAY, Type II DM …). Its FOOT regex must not strip "____" blanks. 054 Q12's "α cells" and Q10's "CD4" were retyped from the rendered key; 090 Q23–24, Q40, 030 Q74 and 011 Q77 were rebuilt as records.

### Pharmacist, added 2026-12-14
- Exam id `pharmacist`; data in `src/data/pharmacist/`. Covers **Pharmacist Gr II** (Health Services, Insurance Medical Services, Oil Palm India) and **Pharmacist cum Dresser Gr III** (Traco Cable). The Ayurveda, Homoeopathy and Siddha pharmacist posts have other syllabi and are not included. Badge "Pharmacist".
- Topics: `pharmacist/topics.js`, from the PSC's detailed syllabus for Pharmacist Gr II in Health Services (Cat. 568/2021, 227/2022, 228/2022, `inline-files/15.%20%20Pharmacist%20-%20Health%20services.pdf`): ten sections of 10 marks, "questions based on D.Pharm":
  - Pharmaceutics, chemistry & pharmacognosy: `pharmaceutics-1` (I a), `pharmaceutics-2` (II b), `pharm-chemistry-1` (I b, inorganic), `pharm-chemistry-2` (III a, organic), `pharmacognosy` (II a).
  - Pharmacology & law: `pharmacology` (III b, with toxicology), `jurisprudence` (IV a).
  - Practice: `store-management` (IV b), `hospital-pharmacy` (V a), `clinical-pharmacy` (V b).
  - The syllabus adds that other D.Pharm topics may be asked; those (biochemistry, health education …) are `other-dpharm` ("Outside the listed sections").
- **Own papers: 576 PYQs**, English medium, modules in `pharmacist/pyq/`:
  - `ph-2026-108.js`: Pharmacist Gr II (Health Services / Oil Palm India), Cat. 367/2025 etc., online test, 2 Jun 2026 (108/2026/OL). 98 of 100. The final key `2026-07/108-2026_0.pdf` carries the question text.
  - `ph-2025-159.js`: Pharmacist, Cat. 029/2025, 155/2025, 27 Nov 2025 (159/2025, booklet A). **Provisional** key; swap in the final key when the PSC publishes it. 95 of 100.
  - `ph-2025-019.js`: Pharmacist Gr II, Cat. 012/2024, 335/2024, 12 Feb 2025 (019/2025, booklet A, final key `2025-02/final_answer_key_pharmacist_grii.pdf`). 98 of 100.
  - `ph-2021-133.js`: Pharmacist cum Dresser Gr III (Traco) / Pharmacist Gr II (IMS), 22 Dec 2021 (133/2021, booklet A). **Provisional** key; no final key was found. 93 of 100.
  - `ph-2021-003.js`: Pharmacist Gr II (SR for SC/ST), Health Services, 4 Jan 2021 (003/2021, booklet A, final key `2021-01/003_2021.pdf`). 97 of 100.
  - `ph-2019-045.js`: Pharmacist Gr II (Health Services / IMS), 6 Sep 2019 (045/2019, booklet A). **Provisional** key; no final key was found. 95 of 100.
- **Reused: none.** No other bank has a pharmacy section.
- No current affairs (the syllabus has none).
- Left out (listed in each module header): disputable keys (108 Q84, Q92; 019 Q20; 159 Q50, Q63 DTAB chairman, Q64 State Pharmacy Council members, Q78; 003 Q22 aloe, Q28 azadirachtin, Q66 Pharmacy Inspectors; 133 Q3, Q35, Q72, Q89, Q100; 045 Q27 levamisole), formulae lost in extraction (019 Q26; 045 Q24, Q62), 159 Q68 (IPC section, replaced by the BNS), 133 Q16 (calls Kala-azar schistosomiasis), Q62 ("latest" amendment), 045 Q88 and Q100 (repeat Q33 and Q80). No questions were deleted by the PSC.
- Not used yet: 4/2015/OL (old online test with a GK section), 25/2025/OL (Ayurveda pharmacist, Malayalam garbled) and the Homoeopathy / Siddha pharmacist papers (other syllabi).
- Pipeline notes:
  - The scratch `make_ph_configs.mjs` writes the configs and `<code>.fixed.json`; `ph/ol.cjs` reads the online-test key (`QuestionN:- … Correct Answer:- Option-X`) into parse JSON. Greek letters, subscripts and isotope notation were retyped from the rendered pages (045 Q1 ⁵⁶₂₆Fe, Q5 MgSO₄ / Na₂B₄O₇ / CaOCl₂, Q67 α₂; 003 Q20 F₀-value, Q42 α,β-unsaturated ketone, Q55 β-blockers).
  - Generators that rebuild a parse-error question as a record must take its key from the key file (`key: q.key ?? keyOf(code)[n]`): the parse entry has no key, and `build.mjs` silently drops a question without one. This had dropped 087 Q89, Q90 and 045 Q18 from Staff Nurse and four records from JHI; both banks are fixed.
  - `build.mjs` now turns a run of em dashes inside a question ("————— are called guide keys.") into a "_____" blank; it used to cut the question there. This repaired questions in LD Typist 148/2023, VEO 062/2019, LP / UP 042/2022 and 045/2022, Police Constable 127/2023 (both builds) and 12th Prelims 084/2022. A dash run at the end of the text (the rule above "SPACE FOR ROUGH WORK") is still dropped. Online-test modules now say in their header that the key carries the question text.
  - Page footers fixed in the same pass: Fireman 048/2023 options ending "48/2023-M M" and University Assistant 091/2026 options ending "91/26 – M" (config `replace`); Staff Nurse and HSA Malayalam 096 Q74 questions that lost their "____" blank.

### KSEB Sub Engineer, added 2026-12-14
- Exam id `kseb-se`; data in `src/data/kseb/`. Kerala PSC's post is **Sub Engineer (Electrical)** in Kerala State Electricity Board Ltd (diploma level).
- Topics: `kseb/topics.js`, from the PSC's detailed syllabus (Cat. 553/2021, `inline-files/10.%20%20Sub%20Engrr%20Electrical%20-%20KSEB.pdf`), six modules:
  - Electrical engineering: `fundamentals` 16 (I: circuit laws, network theorems, power and energy, electrostatics and electromagnetism, materials), `power-systems` 20 (II: power factor, generation, tariff, transmission and distribution, relays and circuit breakers, earthing, electrolysis, heating, welding, traction, energy sources), `measurements` 16 (III: measuring instruments, bridges, CRO, transducers, wiring, IE rules, illumination; Module I's measuring instruments are filed here too), `machines` 16 (IV).
  - Electronics & control: `electronics` 16 (V: devices, rectifiers, amplifiers, oscillators, op-amps, digital circuits), `power-electronics` 16 (VI: power devices and converters, UPS / SMPS, 8085 / 8051, PLC, control systems, DCS).
- **Own papers: 176 PYQs**, booklet A, final keys, English medium, modules in `kseb/pyq/`:
  - `kse-2023-013.js`: Sub Engineer (Electrical), KSEB Ltd, Cat. 553/2021, 10 Feb 2023 (013/2023, final key `2023-03/fky-13-23.pdf`; the listing shows only the provisional key `2023-02/provisional_key__sub_engineer_electrical.pdf`). 88 of 100. Badge "KSEB Sub Engineer".
  - `kse-2026-074.js`: Sub-Engineer, Local Self Government (Electricity wing of Thrissur), Cat. 770/2025, 3 Aug 2026 (074/2026, paper `2026-08/74-26%20%28Set-A%29.pdf`, final key `2026-08/final_answer_key.pdf`). 88 of 100. Badge "Sub Engineer (Thrissur Electricity Wing)". A diploma-level electrical paper on the same topics; its television and communication block (Q71–80) is outside the KSEB syllabus and left out.
- **Reused: none.** No other bank has an electrical engineering section.
- No current affairs (the syllabus has none).
- Left out (listed in each module header): PSC-deleted questions (013 Q17, Q38, Q44, Q45, Q50, Q51, Q60, Q94; 074 Q35, Q76); figures (013 Q92 clipper circuit, 074 Q32 op-amp circuit); disputable keys: 013 Q14 (induction meters "free from frequency error"), Q72 (reducing the anode voltage to zero does turn an SCR off), Q79 (both 8051 Timer 0 and Timer 1 run in 16-bit mode); 074 Q71–80 except Q76 (television and communication).
- Not used yet: KSEB Sub Engineer papers before 2023 (a 2015 provisional key `2018-08/pk16-2015.pdf` and 95/2013 `2018-09/fk-95-2013.pdf` were found, no question papers); key-only diploma electrical papers 105/2022 (Overseer Gr I Elec., PWD / Irrigation), 107/2022 (Draftsman / Overseer Gr II Elec., Harbour Engineering), 075/2023 (Overseer Gr II Elec., Electrician etc.) and 137/2021 (Engineering Asst / Overseer Gr I Elec., PWD): their final keys are saved in the scratch folder, but no question papers are on the listing.
- Pipeline notes: the scratch `make_kse_configs.mjs` writes the configs and `<code>.fixed.json`. In 074/2026 capitals extract lowercase (as in Staff Nurse 087/2025) and option labels are "a) B) c) d)"; `sn/prep.cjs` normalises the labels and the generator capitalises first letters and replaces the rest (LVDT, SCR, RCCB, DPST, TTL, NAND, DPTR, MOV A,@R0 …); a blanket "lf" → "If" broke "self" and "half", so the replacements are word-specific. 074 Q66 says "DC shunt motor" while all its options describe the generator; it reads "generator". Formulae in 013 (9 × 10⁹ N, εr, 10/√2 A, I = 4 + 2√2 sin 314t, 5°, Candela/m²) were retyped from the rendered pages.

### Kerala Administrative Service (KAS), added 2026-12-14
- Exam id `kas`; data in `src/data/kas/`. Kerala PSC's post is **KAS Officer (Junior Time Scale) Trainee**, Streams I–III. The bank covers the preliminary exam (two papers of 100 questions). Badges "KAS Prelims Paper I" / "KAS Prelims Paper II".
- Topics: `kas/topics.js`, from the PSC's KAS preliminary syllabus (`inline-files/Syllabus_KAS_Preliminary.pdf`), which gives no marks; badges show how many questions each topic had in the 2025 papers (`marksNote`).
  - Paper I: `history` (India and Kerala), `world-history`, `kerala-culture` (Cultural Heritage of Kerala), `constitution` and `governance` (section D split: public administration, governance, social justice, rights laws and international relations go to governance), `maths-reasoning`, `geography`.
  - Paper II: `economics` and `kerala-economy` (section A split), `science-tech` and `environment` (section B split: energy and environment), `current-affairs`, `english`, `malayalam` (Kannada and Tamil candidates take their own language section; those papers are not used).
- **Own papers: 356 PYQs**, booklet A, final keys, modules in `kas/pyq/`:
  - `kas-2025-064.js`: Paper I, Cat. 001/2025, 002/2025, 003/2025, 14 Jun 2025 (064/2025, key `2025-07/finalkeyforomr_malayalam-1.pdf`). 90 of 100. English text of the bilingual booklet.
  - `kas-2025-065.js`: Paper II, same day (065/2025, key `2025-07/kas_final_key_malayalam_paper2_pdf-1.pdf`). 88 of 100. Q1–50 English text; Q71–100 Malayalam, read with `kartika.mjs`.
  - `kas-2020-015.js`: Paper I, 22 Feb 2020 (015/2020, English only). 93 of 100.
  - `kas-2020-016.js`: Paper II, 22 Feb 2020 (016/2020, English Q1–70, Malayalam Q71–100 in the legacy font). 85 of 100.
- **Reused: 3,127 questions** as kind `"other"` (`kas/questions.js`): every own paper from LDC through LP / UP School Teacher, the HSA Social Science papers, and the Part A (renaissance, current affairs) questions of the other HSA subjects. `REUSE_TOPIC` maps HSA renaissance and Indian & Kerala history → history, political science → constitution, Kerala governance, civics, administration, rural development, e-governance, RTI and Important Acts → governance, Kerala model → Kerala economy, disaster management, wildlife and forest conservation → environment, computer, IT Act and cyber → science-tech, maths and arithmetic → maths-reasoning. Arts, literature and sports questions are not reused (not limited to Kerala), so Cultural Heritage of Kerala has only the 20 own-paper questions; world history has 29.
- Current Affairs: 96, all reused and fact-checked (the 2025 papers have no separate current-events block; the 2020 ones are pre-2024). 064 Q54 (summits hosted by India 2021–24) and 065 Q15 (HDR 2023-24), Q16 (2023-24 deficits), Q19 (CAD, Q2 FY25) and Q24 (SDG India Index 2023-24) carry a `factCheck` (2026-12-14), although they are filed under their subject topics.
- Left out (listed in each module header): PSC-deleted questions (064 Q10, Q15, Q17, Q23, Q84, Q91; 065 Q5, Q22, Q23, Q42, Q81; 015 Q1, Q67, Q79; 016 Q3, Q6, Q7, Q62); figures (064 Q77 pie chart, Q79); disputable keys (064 Q19, Q83 clock angle; 065 Q4 MSP year; 015 Q72, Q77, Q83, Q89 duplicate options; 016 Q12 NITI chairperson, Q81 sandhi); statistics that could not be fact-checked as worded (065 Q6, Q7, Q14, Q18, Q20); dated items (065 Q9; 016 Q14, Q40 SSLV "upcoming", Q43, Q44 2019 current affairs); 016 Q90 (sentence-part letters lost), Q95 (underlined word), Q97 (answer not in the passage).
- Not used yet: the Tamil and Kannada versions of the papers; the KAS main exam (descriptive).
- Pipeline notes: the scratch `make_kas_configs.mjs` writes the configs and `<code>.fixed.json`; the bilingual booklets go through `kas/splitlang.mjs` (`degree/splitlang.mjs` with a `MODE=en` override). 015/2020 numbers its questions "004." and is normalised first. In 064/2025 the capitals D, L, M, Y extract lowercase (fixed by word: Mahavamsa, Lok Sabha, Delhi, PLO, ILO, BIMSTEC …). 065/2025's Malayalam font leaves some glyphs unmapped in `kartika.mjs`; the generator maps them (229 ഋ, 250 ഢ, 355 ച്ഛ, 378 ന്മ, 248 ഠ, 334 ഷ്, 246 ഞ, 236 ഔ, 389 വ്വ, 109/110 quotes). The 016/2020 passages (paragraph ordering, the English comprehension and the Malayalam passage) are written into each question. Assertion–Reason items with inline options (064 Q66, Q67, Q70; 016 Q48) and 064 Q57–61, Q63 were rebuilt as records.

### Getting the PDFs
- keralapsc.gov.in returns 403 to plain scripted downloads. With the client's permission, fetch the PDFs through the web-fetch agent instead. Do not spoof browser headers.
- The saved files are listed in download order, not in the order of the URLs asked for. Tell paper from key by size (the booklet is the larger file) and check the page footer code before parsing.
- Syllabus PDFs come back as compressed streams the agent can't read; run `scripts/pyq` `extract.mjs` on the saved file.
- The answer-key listing (`/index.php/answerkey_omrexams?tid=All&page=N`) links each exam's question paper and key.

---

## 8. Coding conventions

- Function components and hooks. One component per file.
- Tailwind utilities with the `@theme` tokens; no hard-coded hex values in JSX (`glitter.js` particle colours are the one exception).
- Sections are `<section aria-labelledby>`. Dialogs are `role="alertdialog"` with focus moved to the main button.
- Accessible quiz: buttons for options, an `aria-live` status, and feedback given by text and icon as well as colour.
- Call `ScrollTrigger.refresh()` after fonts load and after route changes (done in `App.jsx`).

## 9. Do not

- Do not add other animation libraries. GSAP only.
- Do not invent PYQs, paper codes or answer keys, and do not label sample questions as PYQs.
- Do not add current-affairs questions without a fact check, or from papers older than 2024.
- Do not open other exams before their question bank exists. Keep them "Coming soon".
- Do not alter the logo files.

## 10. Planned next (from the original plan)

The landing page sections still to build: StatsStrip, HowItWorks, Features, ExamCoverage marquee, ProgressShowcase, Testimonials, Pricing, FAQ, FinalCTA. Their animations stay as first planned. Stats and testimonials need real figures from the client.
