// High School Teacher (Sanskrit) question bank.
// kind "own":   Kerala PSC's Part Time HSA / HSA Sanskrit exam 014/2022, 16 Mar 2022, booklet A, final key (English
//               Part A and Sanskrit Part B).
// kind "other": questions from every earlier bank (LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO,
//               Degree Prelims, Secretariat Assistant, University Assistant, Sub Inspector, Board Assistant, LP / UP
//               School Teacher, HSA Social Science, Natural Science, Physical Science, Mathematics, English, Malayalam, Hindi and Arabic) whose topic is
//               in this syllabus (mapped with REUSE_TOPIC). Each keeps its own exam name. The other HSA subjects share
//               Part A, so their renaissance, general-knowledge, current-affairs and teaching questions come in as
//               they are. Papers built twice (127/2023, 244/2023 and 027/2024 in the LDC bank, 036/2023 in the VFA
//               bank) are taken once.
import hssa2022_014 from "./pyq/hssa-2022-014";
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
import { papers as hsarPapers } from "../hsaarb/questions";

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

const M = "HSA Sanskrit";
export const papers = [
  { code: "014/2022", year: 2022, kind: "own", exam: M, label: "PT HSA / HSA Sanskrit, 16 Mar 2022", questions: hssa2022_014 },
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
  // HSA English, Malayalam, Hindi and Arabic share only Part A (their Part B ids such as poetry, criticism, grammar are their
  // own languages).
  ...[...hsePapers, ...hsmlPapers, ...hshiPapers, ...hsarPapers].filter(own).map(asOther).map((p) => ({ ...p, questions: p.questions.filter((q) => PART_A.has(q.topic)) })),
];

export const questions = papers.flatMap((p) => p.questions);
