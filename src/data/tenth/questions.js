// 10th Level Preliminary Exam question bank.
// Own papers: Kerala PSC's SSLC-level common preliminary exams (185/2024, 005/2025 for
// Store Keeper, Assistant etc.; 066/2026, 073/2026 for LGS, Storeman, LDC etc.).
// The syllabus is the same as LGS (same ten topics and marks), so the whole LGS bank is
// reused as kind "other": the four LGS papers and the LDC-bank questions already filed
// under LGS topics. Each keeps its own exam name in the question badge.
import p10_2024_185 from "./pyq/p10-2024-185";
import p10_2025_005 from "./pyq/p10-2025-005";
import p10_2026_066 from "./pyq/p10-2026-066";
import p10_2026_073 from "./pyq/p10-2026-073";
import { papers as lgsPapers } from "../lgs/questions";

export const papers = [
  { code: "185/2024", year: 2024, kind: "own", exam: "10th Prelims", label: "10th Level Prelims, 28 Dec 2024", questions: p10_2024_185 },
  { code: "005/2025", year: 2025, kind: "own", exam: "10th Prelims", label: "10th Level Prelims, 11 Jan 2025", questions: p10_2025_005 },
  { code: "066/2026", year: 2026, kind: "own", exam: "10th Prelims", label: "SSLC-level Prelims (LGS, Storeman, LDC), 18 Jul 2026", questions: p10_2026_066 },
  { code: "073/2026", year: 2026, kind: "own", exam: "10th Prelims", label: "SSLC-level Prelims (LGS, Storeman, LDC), 1 Aug 2026", questions: p10_2026_073 },
  ...lgsPapers.map((p) => ({ ...p, kind: "other" })),
];

export const questions = papers.flatMap((p) => p.questions);
