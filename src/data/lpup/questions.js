// LP / UP School Teacher question bank.
// kind "own":   Kerala PSC's L P and U P School Teacher (Malayalam Medium) exams, booklet A, final keys:
//               088/2024 (LPST, 20 Jul 2024), 080/2024 (UPST, 6 Jul 2024), 126/2023 (UPST, 21 Jul 2023),
//               045/2022 (LPST, 28 Apr 2022) and 042/2022 (UPST, 23 Apr 2022).
// kind "other": questions from every earlier bank (LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist, VEO,
//               Degree Prelims, Secretariat Assistant, University Assistant, Sub Inspector, Board Assistant) whose
//               topic is in this syllabus (mapped with REUSE_TOPIC). Each keeps its own exam name. Papers built twice
//               (127/2023, 244/2023 and 027/2024 in the LDC bank, 036/2023 in the VFA bank) are taken once, from their
//               fuller build.
import lp2024_088 from "./pyq/lp-2024-088";
import up2024_080 from "./pyq/up-2024-080";
import up2023_126 from "./pyq/up-2023-126";
import lp2022_045 from "./pyq/lp-2022-045";
import up2022_042 from "./pyq/up-2022-042";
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

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const LP = "LP School Teacher";
const UP = "UP School Teacher";
export const papers = [
  { code: "088/2024", year: 2024, kind: "own", exam: LP, label: "L P School Teacher (Malayalam Medium), 20 Jul 2024", questions: lp2024_088 },
  { code: "080/2024", year: 2024, kind: "own", exam: UP, label: "U P School Teacher (Malayalam Medium), 6 Jul 2024", questions: up2024_080 },
  { code: "126/2023", year: 2023, kind: "own", exam: UP, label: "U P School Teacher (Malayalam Medium), 21 Jul 2023", questions: up2023_126 },
  { code: "045/2022", year: 2022, kind: "own", exam: LP, label: "L P School Teacher (Malayalam Medium), 28 Apr 2022", questions: lp2022_045 },
  { code: "042/2022", year: 2022, kind: "own", exam: UP, label: "U P School Teacher (Malayalam Medium), 23 Apr 2022", questions: up2022_042 },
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
  ...boardPapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
