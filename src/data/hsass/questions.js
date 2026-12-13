// High School Teacher (Social Science) question bank.
// kind "own":   Kerala PSC's HSA / HST Social Science exams, booklet A, final keys: 020/2022 (Malayalam medium,
//               27 Mar 2022, all sections), 141/2025 (Malayalam medium, 4 Nov 2025, Q1–20 only: the rest is in a
//               Malayalam font the converter cannot read) and 015/2022 (Tamil medium, 15 Mar 2022, the English
//               Q1–20 only).
// kind "other": questions from every earlier bank (LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO,
//               Degree Prelims, Secretariat Assistant, University Assistant, Sub Inspector, Board Assistant, LP / UP
//               School Teacher) whose topic is in this syllabus (mapped with REUSE_TOPIC). Each keeps its own exam
//               name. Papers built twice (127/2023, 244/2023 and 027/2024 in the LDC bank, 036/2023 in the VFA bank)
//               are taken once, from their fuller build.
import hss2022_020 from "./pyq/hss-2022-020";
import hss2025_141 from "./pyq/hss-2025-141";
import hss2022_015 from "./pyq/hss-2022-015";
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

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const SS = "HSA Social Science";
export const papers = [
  { code: "141/2025", year: 2025, kind: "own", exam: SS, label: "HST Social Science (Malayalam Medium), 4 Nov 2025", questions: hss2025_141 },
  { code: "020/2022", year: 2022, kind: "own", exam: SS, label: "HSA Social Science (Malayalam Medium), 27 Mar 2022", questions: hss2022_020 },
  { code: "015/2022", year: 2022, kind: "own", exam: SS + " (Tamil Medium)", label: "HSA Social Science (Tamil Medium), 15 Mar 2022", questions: hss2022_015 },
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
];

export const questions = papers.flatMap((p) => p.questions);
