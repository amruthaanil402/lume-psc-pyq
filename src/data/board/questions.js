// Company / Corporation / Board Assistant question bank.
// kind "own":   Kerala PSC's main exams for Assistant-level posts in Government companies, corporations and boards,
//               booklet A: 060/2023 (Degree Level Main 2022 for KSFE / KSEB / KMML / KELTRON etc., 6 Jun 2023, final
//               key, Malayalam text) and 102/2026 (Junior Assistant / Assistant Gr. II / LD Clerk etc. in companies,
//               5 Dec 2026, provisional key; English text, its Malayalam pages have no readable text).
// kind "other": questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO, Degree Prelims,
//               Secretariat Assistant, University Assistant and Sub Inspector banks whose topic is in this syllabus
//               (mapped with REUSE_TOPIC). Each keeps its own exam name. Papers built twice (127/2023, 244/2023 and
//               027/2024 in the LDC bank, 036/2023 in the VFA bank) are taken once, from their fuller build.
import ba2023_060 from "./pyq/ba-2023-060";
import ba2026_102 from "./pyq/ba-2026-102";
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

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const EXAM = "Company / Board Assistant";
export const papers = [
  { code: "102/2026", year: 2026, kind: "own", exam: EXAM, label: "Junior Assistant / Assistant Gr. II etc. in Government companies, 5 Dec 2026", questions: ba2026_102 },
  { code: "060/2023", year: 2023, kind: "own", exam: EXAM, label: "Assistant posts in KSFE / KSEB / KMML / KELTRON etc. (Degree Level Main), 6 Jun 2023", questions: ba2023_060 },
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
  ...siPapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
