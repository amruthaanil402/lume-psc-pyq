// High School Teacher (English) question bank.
// kind "own":   Kerala PSC's HSA / HST English exams (English medium), booklet A, final keys:
//               069/2022, 15 Jun 2022, and 106/2025, 20 Aug 2025.
// kind "other": questions from every earlier bank (LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO,
//               Degree Prelims, Secretariat Assistant, University Assistant, Sub Inspector, Board Assistant, LP / UP
//               School Teacher, HSA Social Science, Natural Science, Physical Science and Mathematics) whose topic is
//               in this syllabus (mapped with REUSE_TOPIC). Each keeps its own exam name. The other HSA subjects share
//               Part A, so their renaissance, general-knowledge, current-affairs and teaching questions come in as
//               they are. Papers built twice (127/2023, 244/2023 and 027/2024 in the LDC bank, 036/2023 in the VFA
//               bank) are taken once.
import hse2022_069 from "./pyq/hse-2022-069";
import hse2025_106 from "./pyq/hse-2025-106";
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
import { papers as siPapers } from "../si/questions";
import { papers as boardPapers } from "../board/questions";
import { papers as lpupPapers } from "../lpup/questions";
import { papers as hssPapers } from "../hsass/questions";
import { papers as hsnPapers } from "../hsans/questions";
import { papers as hspPapers } from "../hsaps/questions";
import { papers as hsmPapers } from "../hsamaths/questions";

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const E = "HSA English";
export const papers = [
  { code: "106/2025", year: 2025, kind: "own", exam: E, label: "HST English, 20 Aug 2025", questions: hse2025_106 },
  { code: "069/2022", year: 2022, kind: "own", exam: E, label: "High School Teacher English, 15 Jun 2022", questions: hse2022_069 },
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
  ...siPapers.filter(own).map(asOther),
  ...boardPapers.filter(own).map(asOther),
  ...lpupPapers.filter(own).map(asOther),
  ...hssPapers.filter(own).map(asOther),
  ...hsnPapers.filter(own).map(asOther),
  ...hspPapers.filter(own).map(asOther),
  ...hsmPapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
