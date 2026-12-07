// Beat Forest Officer question bank.
// kind "own":   a BFO paper (official Kerala PSC paper and final key), filed under BFO topics,
//               special-topics section (forest, wildlife, conservation, IT Act) included.
//               027/2024 is also in the LDC bank, which uses only its LDC-syllabus questions.
// kind "other": the rest of the LDC bank. Parts I–V of the BFO syllabus use the LDC topics, so every
//               LDC-bank question under one of those topics fits; Computer Basics and Important Acts
//               are not in the BFO syllabus and are left out. Each question keeps its own exam name.
import bfo2023_035 from "./pyq/bfo-2023-035";
import bfo2024_027 from "./pyq/bfo-2024-027";
import bfo2025_172 from "./pyq/bfo-2025-172";
import bfo2026_044 from "./pyq/bfo-2026-044";
import { topics } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";

const bfoTopicIds = new Set(topics.map((t) => t.id));

export const papers = [
  { code: "035/2023", year: 2023, kind: "own", exam: "Beat Forest Officer", label: "Beat Forest Officer, 9 May 2023", questions: bfo2023_035 },
  { code: "027/2024", year: 2024, kind: "own", exam: "Beat Forest Officer", label: "Beat Forest Officer, 24 Feb 2024", questions: bfo2024_027 },
  { code: "172/2025", year: 2025, kind: "own", exam: "Beat Forest Officer", label: "Beat Forest Officer, 20 Dec 2025", questions: bfo2025_172 },
  { code: "044/2026", year: 2026, kind: "own", exam: "Beat Forest Officer", label: "Beat Forest Officer, 6 May 2026", questions: bfo2026_044 },
  ...ldcPapers
    .filter((p) => p.code !== "027/2024")
    .map((p) => ({ ...p, kind: "other", questions: p.questions.filter((q) => bfoTopicIds.has(q.topic)) })),
];

export const questions = papers.flatMap((p) => p.questions);
