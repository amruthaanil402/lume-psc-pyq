// Secretariat Assistant question bank.
// kind "own":   Kerala PSC's Assistant / Assistant Auditor (Secretariat, KPSC etc.) Main Examination, 27 Sep 2025,
//               Paper I (122/2025) and Paper II (123/2025), booklet A, final keys. Paper I's Malayalam section
//               (Q88–100) has no readable text layer, so it is not included. The 2022 main exam (128/2022) is a
//               scan, so it is not used yet.
// kind "other": questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO and Degree
//               Prelims banks whose topic is in this syllabus (mapped with REUSE_TOPIC). Each keeps its own exam
//               name. Papers built twice (127/2023, 244/2023 and 027/2024 in the LDC bank, 036/2023 in the VFA
//               bank) are taken once, from their fuller build.
import sa2025_122 from "./pyq/sa-2025-122";
import sa2025_123 from "./pyq/sa-2025-123";
import { topics, REUSE_TOPIC } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";
import { papers as firemanPapers } from "../fireman/questions";
import { papers as twelfthPapers } from "../twelfth/questions";
import { papers as cpoPapers } from "../cpo/questions";
import { papers as ceoPapers } from "../ceo/questions";
import { papers as typistPapers } from "../typist/questions";
import { papers as veoPapers } from "../veo/questions";
import { papers as degreePapers } from "../degree/questions";

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const EXAM = "Secretariat Assistant";
export const papers = [
  { code: "122/2025", year: 2025, kind: "own", exam: EXAM, label: "Assistant / Assistant Auditor Main Exam, Paper I, 27 Sep 2025", questions: sa2025_122 },
  { code: "123/2025", year: 2025, kind: "own", exam: EXAM, label: "Assistant / Assistant Auditor Main Exam, Paper II, 27 Sep 2025", questions: sa2025_123 },
  // LDC bank, minus the papers whose fuller builds come in below (127/2023 CPO, 244/2023 Fireman, 027/2024 BFO)
  ...ldcPapers.filter((p) => !["127/2023", "244/2023", "027/2024"].includes(p.code)).map(asOther),
  ...vfaPapers.filter((p) => own(p) && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter(own).map(asOther),
  ...firemanPapers.filter(own).map(asOther),
  ...twelfthPapers.filter(own).map(asOther),
  ...cpoPapers.filter(own).map(asOther),
  ...ceoPapers.filter(own).map(asOther),
  ...typistPapers.filter(own).map(asOther),
  ...veoPapers.filter(own).map(asOther),
  ...degreePapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
