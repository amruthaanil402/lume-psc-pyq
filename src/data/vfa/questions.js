// Village Field Assistant question bank.
// kind "own":   a VFA paper (official Kerala PSC paper and key).
// kind "other": the rest of the LDC bank. The VFA syllabus has the same topics and marks as the
//               LDC syllabus, so every LDC-bank question fits; each keeps its own exam name.
import vfa2023_036 from "../ldc/pyq/vfa-2023-036";
import vfa2025_032 from "./pyq/vfa-2025-032";
import vfa2026_085 from "./pyq/vfa-2026-085";
import vfa2026_094 from "./pyq/vfa-2026-094";
import { papers as ldcPapers } from "../ldc/questions";

export const papers = [
  { code: "036/2023", year: 2023, kind: "own", exam: "Village Field Assistant", label: "VFA (SSLC-level Main), 11 May 2023", questions: vfa2023_036 },
  { code: "032/2025", year: 2025, kind: "own", exam: "Village Field Assistant", label: "VFA, 28 Apr 2025", questions: vfa2025_032 },
  { code: "085/2026", year: 2026, kind: "own", exam: "Village Field Assistant", label: "VFA (TVM, PTA, IDK, MLP, WYD), 19 Sep 2026", questions: vfa2026_085 },
  { code: "094/2026", year: 2026, kind: "own", exam: "Village Field Assistant", label: "VFA (KLM, EKM, PKD, KNR), 31 Oct 2026", questions: vfa2026_094 },
  ...ldcPapers.filter((p) => p.code !== "036/2023").map((p) => ({ ...p, kind: "other" })),
];

export const questions = papers.flatMap((p) => p.questions);
