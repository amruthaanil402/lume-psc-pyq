// High School Teacher (Arabic) question bank.
// kind "own":   Kerala PSC's HST / Part Time HST Arabic exams, booklet A, final keys: 033/2024, 3 Apr 2024 (English
//               Part A and Arabic Part B); 115/2023, 13 Jul 2023, and 116/2021, 19 Nov 2021 (their English Part A only).
// kind "other": questions from every earlier bank (LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO,
//               Degree Prelims, Secretariat Assistant, University Assistant, Sub Inspector, Board Assistant, LP / UP
//               School Teacher, HSA Social Science, Natural Science, Physical Science, Mathematics, English, Malayalam and Hindi) whose topic is
//               in this syllabus (mapped with REUSE_TOPIC). Each keeps its own exam name. The other HSA subjects share
//               Part A, so their renaissance, general-knowledge, current-affairs and teaching questions come in as
//               they are. Papers built twice (127/2023, 244/2023 and 027/2024 in the LDC bank, 036/2023 in the VFA
//               bank) are taken once.
import hsar2021_116 from "./pyq/hsar-2021-116";
import hsar2023_115 from "./pyq/hsar-2023-115";
import hsar2024_033 from "./pyq/hsar-2024-033";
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
import { papers as hsePapers } from "../hsaeng/questions";
import { papers as hsmlPapers } from "../hsamal/questions";
import { papers as hshiPapers } from "../hsahin/questions";

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";
const PART_A = new Set(["renaissance", "general-knowledge", "current-affairs", "pedagogy"]);

const M = "HSA Arabic";
export const papers = [
  { code: "033/2024", year: 2024, kind: "own", exam: M, label: "HST Arabic, 3 Apr 2024", questions: hsar2024_033 },
  { code: "115/2023", year: 2023, kind: "own", exam: M, label: "HST Arabic, 13 Jul 2023", questions: hsar2023_115 },
  { code: "116/2021", year: 2021, kind: "own", exam: M, label: "Part Time HST Arabic, 19 Nov 2021", questions: hsar2021_116 },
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
  // HSA English, Malayalam and Hindi share only Part A (their Part B ids such as poetry, criticism, grammar are their
  // own languages).
  ...[...hsePapers, ...hsmlPapers, ...hshiPapers].filter(own).map(asOther).map((p) => ({ ...p, questions: p.questions.filter((q) => PART_A.has(q.topic)) })),
];

export const questions = papers.flatMap((p) => p.questions);
