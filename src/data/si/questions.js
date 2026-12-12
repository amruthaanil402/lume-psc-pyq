// Sub Inspector of Police question bank.
// kind "own":   Kerala PSC's Sub Inspector of Police / Armed Police Sub Inspector main exams, booklet A, final keys:
//               109/2025 (30 Aug 2025; English text, its Malayalam section is unreadable), 127/2024 (26 Sep 2024)
//               and 158/2023 (23 Aug 2023). Their IPC / CrPC questions are left out (repealed on 1 July 2024).
//               Q1–80 are printed in English and Malayalam; 127/2024 and 158/2023 use the Malayalam text.
// kind "other": questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree
//               Prelims, Secretariat Assistant and University Assistant banks whose topic is in this syllabus (mapped with
//               REUSE_TOPIC). Each keeps its own exam name. Papers built twice (127/2023, 244/2023 and 027/2024
//               in the LDC bank, 036/2023 in the VFA bank) are taken once, from their fuller build.
import si2025_109 from "./pyq/si-2025-109";
import si2024_127 from "./pyq/si-2024-127";
import si2023_158 from "./pyq/si-2023-158";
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
import { papers as univPapers } from "../univ/questions";

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const EXAM = "Sub Inspector of Police";
export const papers = [
  { code: "109/2025", year: 2025, kind: "own", exam: EXAM, label: "SI of Police / Armed Police SI Main Exam, 30 Aug 2025", questions: si2025_109 },
  { code: "127/2024", year: 2024, kind: "own", exam: EXAM, label: "SI of Police / Armed Police SI Main Exam, 26 Sep 2024", questions: si2024_127 },
  { code: "158/2023", year: 2023, kind: "own", exam: EXAM, label: "SI of Police (Trainee) Main Exam, 23 Aug 2023", questions: si2023_158 },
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
  ...univPapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
