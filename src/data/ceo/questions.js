// Civil Excise Officer question bank.
// kind "own":   a Civil Excise Officer / Women Civil Excise Officer paper (official Kerala PSC paper and final
//               key), excise special section included.
// kind "other": questions from the LDC, VFA, BFO, Fireman, 12th Prelims and CPO banks whose topic is in the
//               CEO syllabus. Parts I–V use the LDC topic ids, so those questions fit as they are; NDPS and
//               IT Act questions from the police papers fit the special section too. Computer, other acts,
//               police law, forestry, fire-service and first-aid questions are left out. Each keeps its own
//               exam name.
import ceo2025_053 from "./pyq/ceo-2025-053";
import ceo2026_011 from "./pyq/ceo-2026-011";
import { topics } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";
import { papers as firemanPapers } from "../fireman/questions";
import { papers as twelfthPapers } from "../twelfth/questions";
import { papers as cpoPapers } from "../cpo/questions";

const ceoTopicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({ ...p, kind: "other", questions: p.questions.filter((q) => ceoTopicIds.has(q.topic)) });

export const papers = [
  { code: "053/2025", year: 2025, kind: "own", exam: "Civil Excise Officer", label: "Civil Excise Officer (Trainee) / Women Civil Excise Officer, 17 May 2025", questions: ceo2025_053 },
  { code: "011/2026", year: 2026, kind: "own", exam: "Women Civil Excise Officer", label: "Women Civil Excise Officer (Trainee), 7 Feb 2026", questions: ceo2026_011 },
  // LDC bank, minus the papers whose fuller builds come in below (127/2023 CPO, 244/2023 Fireman, 027/2024 BFO)
  ...ldcPapers.filter((p) => !["127/2023", "244/2023", "027/2024"].includes(p.code)).map(asOther),
  ...vfaPapers.filter((p) => p.kind === "own" && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter((p) => p.kind === "own").map(asOther),
  ...firemanPapers.filter((p) => p.kind === "own").map(asOther),
  ...twelfthPapers.filter((p) => p.kind === "own").map(asOther),
  ...cpoPapers.filter((p) => p.kind === "own").map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
