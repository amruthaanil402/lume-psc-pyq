// Degree Level Preliminary Exam question bank.
// kind "own":   Kerala PSC's degree-level common preliminary papers (official paper, booklet A, and final key):
//               the 2024 Common Prelims Stage II and III, and the 2025 Graduate Level Prelims (SI of Police,
//               Range Forest Officer, Excise Inspector etc.). The 2025 papers' Malayalam section (Q91–100)
//               has no readable text layer, so those questions are not included.
// kind "other": questions from the LDC, VFA, BFO, Fireman, 12th Prelims, CPO, CEO, LD Typist and VEO banks whose
//               topic fits the degree syllabus (mapped with REUSE_TOPIC, e.g. Physics → Science & Technology).
//               Each keeps its own exam name. Papers built twice (127/2023, 244/2023 and 027/2024 in the LDC
//               bank, 036/2023 in the VFA bank) are taken once, from their fuller build.
import dlp2024_047 from "./pyq/dlp-2024-047";
import dlp2024_071 from "./pyq/dlp-2024-071";
import dlp2025_056 from "./pyq/dlp-2025-056";
import dlp2025_072 from "./pyq/dlp-2025-072";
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

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const EXAM = "Degree Prelims";
export const papers = [
  { code: "047/2024", year: 2024, kind: "own", exam: EXAM, label: "Degree Level Common Prelims, Stage II, 25 May 2024", questions: dlp2024_047 },
  { code: "071/2024", year: 2024, kind: "own", exam: EXAM, label: "Degree Level Common Prelims, Stage III, 15 Jun 2024", questions: dlp2024_071 },
  { code: "056/2025", year: 2025, kind: "own", exam: EXAM, label: "Graduate Level Prelims (SI, RFO, Excise Inspector etc.), 24 May 2025", questions: dlp2025_056 },
  { code: "072/2025", year: 2025, kind: "own", exam: EXAM, label: "Graduate Level Prelims (SI, RFO, Excise Inspector etc.), 28 Jun 2025", questions: dlp2025_072 },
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
];

export const questions = papers.flatMap((p) => p.questions);
