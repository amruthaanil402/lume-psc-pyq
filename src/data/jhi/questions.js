// Junior Health Inspector Gr II question bank.
// kind "own": Kerala PSC's Junior Health Inspector Gr II papers (English medium), booklet A:
//   054/2026/OL, online test, 7 Apr 2026 (final key, which carries the question text);
//   030/2025, 25 Apr 2025 (final key); 090/2021, 23 Jul 2021 (final key);
//   011/2021, 12 Jan 2021 (provisional key: no final key is on the PSC site).
// kind "other": the Staff Nurse papers' anatomy, microbiology, psychology and sociology questions, and the
//   Fireman papers' first-aid questions (mapped with REUSE_TOPIC). Each keeps its own exam name.
import { topics, REUSE_TOPIC } from "./topics";
import { papers as nursePapers } from "../nurse/questions";
import { papers as firemanPapers } from "../fireman/questions";
import jhi2026_054 from "./pyq/jhi-2026-054";
import jhi2025_030 from "./pyq/jhi-2025-030";
import jhi2021_090 from "./pyq/jhi-2021-090";
import jhi2021_011 from "./pyq/jhi-2021-011";

const REUSE = new Set(["anatomy", "microbiology", "psychology", "sociology", "first-aid"]);
const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .filter((q) => REUSE.has(q.topic))
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";

const E = "Junior Health Inspector";
export const papers = [
  { code: "054/2026/OL", year: 2026, kind: "own", exam: E, label: "Junior Health Inspector Gr II, online test, 7 Apr 2026", questions: jhi2026_054 },
  { code: "030/2025", year: 2025, kind: "own", exam: E, label: "Junior Health Inspector Gr II, 25 Apr 2025", questions: jhi2025_030 },
  { code: "090/2021", year: 2021, kind: "own", exam: E, label: "Junior Health Inspector Gr II, 23 Jul 2021", questions: jhi2021_090 },
  { code: "011/2021", year: 2021, kind: "own", exam: E, label: "Junior Health Inspector Gr II, 12 Jan 2021", questions: jhi2021_011 },
  ...nursePapers.filter(own).map(asOther),
  ...firemanPapers.filter(own).map(asOther),
];
