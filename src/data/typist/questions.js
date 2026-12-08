// LD Typist question bank.
// kind "own":   an LD Typist / Clerk Typist / Typist Gr II paper (official Kerala PSC paper and final key).
// kind "other": questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO and CEO banks whose topic is in the
//               LD Typist syllabus (history, geography, economics, current affairs, computer basics, English,
//               Malayalam). Everything else is left out. Each keeps its own exam name.
import ldt2023_004 from "./pyq/ldt-2023-004";
import ldt2023_038 from "./pyq/ldt-2023-038";
import ldt2023_148 from "./pyq/ldt-2023-148";
import { topics } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";
import { papers as firemanPapers } from "../fireman/questions";
import { papers as twelfthPapers } from "../twelfth/questions";
import { papers as cpoPapers } from "../cpo/questions";
import { papers as ceoPapers } from "../ceo/questions";

const typistTopicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({ ...p, kind: "other", questions: p.questions.filter((q) => typistTopicIds.has(q.topic)) });
const own = (p) => p.kind === "own";

export const papers = [
  { code: "148/2023", year: 2023, kind: "own", exam: "LD Typist", label: "LD Typist / Clerk Typist / Computer Assistant Gr II etc., 12 Aug 2023", questions: ldt2023_148 },
  { code: "038/2023", year: 2023, kind: "own", exam: "LD Typist", label: "Junior Typist / LD Typist / Typist Gr II (SSLC Level Main 2022), 16 May 2023", questions: ldt2023_038 },
  { code: "004/2023", year: 2023, kind: "own", exam: "LD Typist", label: "LD Typist / Clerk Typist / Typist Clerk (NCC / Sainik Welfare and various), 19 Jan 2023", questions: ldt2023_004 },
  // LDC bank, minus the papers whose fuller builds come in below (127/2023 CPO, 244/2023 Fireman, 027/2024 BFO)
  ...ldcPapers.filter((p) => !["127/2023", "244/2023", "027/2024"].includes(p.code)).map(asOther),
  ...vfaPapers.filter((p) => own(p) && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter(own).map(asOther),
  ...firemanPapers.filter(own).map(asOther),
  ...twelfthPapers.filter(own).map(asOther),
  ...cpoPapers.filter(own).map(asOther),
  ...ceoPapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
