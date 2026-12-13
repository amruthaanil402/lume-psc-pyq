// High School Teacher (Physical Science) question bank.
// kind "own":   Kerala PSC's HST Physical Science exam (Malayalam medium), booklet A, final key: 099/2025, 6 Aug 2025.
//               Its Malayalam pages (Q21–100) are set in the Kartika font and were decoded glyph by glyph.
// kind "other": questions from every earlier bank (LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO,
//               Degree Prelims, Secretariat Assistant, University Assistant, Sub Inspector, Board Assistant, LP / UP
//               School Teacher, HSA Social Science, HSA Natural Science) whose topic is in this syllabus (mapped with
//               REUSE_TOPIC). Each keeps its own exam name. The other HSA subjects share Part A, so their renaissance,
//               general-knowledge, current-affairs and teaching questions come in as they are. Papers built twice
//               (127/2023, 244/2023 and 027/2024 in the LDC bank, 036/2023 in the VFA bank) are taken once.
import hsp2025_099 from "./pyq/hsp-2025-099";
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

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const PS = "HSA Physical Science";
export const papers = [
  { code: "099/2025", year: 2025, kind: "own", exam: PS, label: "HST Physical Science (Malayalam Medium), 6 Aug 2025", questions: hsp2025_099 },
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
];

export const questions = papers.flatMap((p) => p.questions);
