// Fireman (Fire & Rescue Officer) question bank.
// kind "own":   a Fireman / (Woman) Fire & Rescue Officer paper (official Kerala PSC paper and key).
// kind "other": questions from the LDC, VFA and BFO banks whose topic is in the Fireman syllabus.
//               Parts I–V of the Fireman syllabus use the LDC topic ids, so those questions fit as they
//               are; LDC Computer / Important Acts and BFO forestry questions are left out, BFO IT Act
//               questions are kept. Each keeps its own exam name.
import fro2022_018 from "./pyq/fro-2022-018";
import fro2023_048 from "./pyq/fro-2023-048";
import fro2023_244 from "./pyq/fro-2023-244";
import fro2024_020 from "./pyq/fro-2024-020";
import fro2025_084 from "./pyq/fro-2025-084";
import fro2025_167 from "./pyq/fro-2025-167";
import { topics } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";

const firemanTopicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({ ...p, kind: "other", questions: p.questions.filter((q) => firemanTopicIds.has(q.topic)) });

export const papers = [
  { code: "018/2022", year: 2022, kind: "own", exam: "Fireman", label: "Fireman / Firewoman (Trainee), 13 Mar 2022", questions: fro2022_018 },
  { code: "048/2023", year: 2023, kind: "own", exam: "Fire & Rescue Officer", label: "Fire & Rescue Officer (+2 Level Main), 29 May 2023", questions: fro2023_048 },
  { code: "244/2023", year: 2023, kind: "own", exam: "Fire & Rescue Officer", label: "Fire & Rescue Officer (Trainee), 23 Dec 2023", questions: fro2023_244 },
  { code: "020/2024", year: 2024, kind: "own", exam: "Woman Fire & Rescue Officer", label: "Woman Fire & Rescue Officer, 10 Feb 2024", questions: fro2024_020 },
  { code: "084/2025", year: 2025, kind: "own", exam: "Woman Fire & Rescue Officer", label: "Woman Fire & Rescue Officer / Fireman Gr II, 12 Jul 2025", questions: fro2025_084 },
  { code: "167/2025", year: 2025, kind: "own", exam: "Woman Fire & Rescue Officer", label: "Woman Fire & Rescue Officer, 6 Dec 2025", questions: fro2025_167 },
  ...ldcPapers.filter((p) => p.code !== "244/2023").map(asOther),
  ...vfaPapers.filter((p) => p.kind === "own" && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter((p) => p.kind === "own" && p.code !== "027/2024").map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
