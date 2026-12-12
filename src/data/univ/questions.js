// University Assistant question bank.
// kind "own":   Kerala PSC's Assistant (Universities in Kerala) main exams, booklet A, final keys:
//               160/2023 (25 Aug 2023, Cat. 486/2022) and 091/2026 (14 Oct 2026, Cat. 454/2025).
//               Q1–80 are printed in English and Malayalam; the modules use the Malayalam text.
// kind "other": questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree
//               Prelims and Secretariat Assistant banks whose topic is in this syllabus (mapped with
//               REUSE_TOPIC). Each keeps its own exam name. Papers built twice (127/2023, 244/2023 and 027/2024
//               in the LDC bank, 036/2023 in the VFA bank) are taken once, from their fuller build.
import ua2023_160 from "./pyq/ua-2023-160";
import ua2026_091 from "./pyq/ua-2026-091";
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
import { papers as secasstPapers } from "../secasst/questions";

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const EXAM = "University Assistant";
export const papers = [
  { code: "091/2026", year: 2026, kind: "own", exam: EXAM, label: "Assistant (Universities in Kerala), 14 Oct 2026", questions: ua2026_091 },
  { code: "160/2023", year: 2023, kind: "own", exam: EXAM, label: "Assistant (Universities in Kerala) Main Exam, 25 Aug 2023", questions: ua2023_160 },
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
  ...secasstPapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
