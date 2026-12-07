// 12th Level Preliminary Exam question bank.
// kind "own":   Kerala PSC's Plus Two Level Common Preliminary Exam 2022 papers (official paper and final key).
//               Stage III (088/2022) and the 2021 papers (041/2021, 042/2021) are scans or have no
//               question paper online, so they are not used yet.
// kind "other": questions from the LDC, VFA, BFO and Fireman banks whose topic is in the Plus Two
//               syllabus. The syllabus has the LDC sections, so those questions fit; their topic is
//               mapped with REUSE_TOPIC (e.g. LDC Important Acts → Civics). Forestry, fire-service and
//               first-aid questions are left out. Each keeps its own exam name.
//               Papers built twice (244/2023 in the LDC and Fireman banks, 027/2024 in the LDC and BFO
//               banks, 036/2023 in the LDC and VFA banks) are taken once.
import p12_2022_080 from "./pyq/p12-2022-080";
import p12_2022_084 from "./pyq/p12-2022-084";
import { topics, REUSE_TOPIC } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";
import { papers as firemanPapers } from "../fireman/questions";

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});

export const papers = [
  { code: "080/2022", year: 2022, kind: "own", exam: "12th Prelims", label: "Plus Two Level Common Prelims, Stage I, 6 Aug 2022", questions: p12_2022_080 },
  { code: "084/2022", year: 2022, kind: "own", exam: "12th Prelims", label: "Plus Two Level Common Prelims, Stage II, 27 Aug 2022", questions: p12_2022_084 },
  ...ldcPapers.filter((p) => p.code !== "244/2023" && p.code !== "027/2024").map(asOther),
  ...vfaPapers.filter((p) => p.kind === "own" && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter((p) => p.kind === "own").map(asOther),
  ...firemanPapers.filter((p) => p.kind === "own").map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
