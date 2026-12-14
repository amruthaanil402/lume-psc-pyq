// Pharmacist Grade II question bank.
// kind "own": Kerala PSC's Pharmacist papers (English medium, D.Pharm level):
//   108/2026/OL, online test, 2 Jun 2026 (final key, which carries the question text);
//   019/2025, 12 Feb 2025 and 003/2021, 4 Jan 2021 (final keys);
//   159/2025, 27 Nov 2025, 133/2021, 22 Dec 2021 and 045/2019, 6 Sep 2019 (provisional keys).
// No questions are reused: no other bank has a pharmacy section.
import ph2026_108 from "./pyq/ph-2026-108";
import ph2025_159 from "./pyq/ph-2025-159";
import ph2025_019 from "./pyq/ph-2025-019";
import ph2021_133 from "./pyq/ph-2021-133";
import ph2021_003 from "./pyq/ph-2021-003";
import ph2019_045 from "./pyq/ph-2019-045";

const E = "Pharmacist";
export const papers = [
  { code: "108/2026/OL", year: 2026, kind: "own", exam: E, label: "Pharmacist Gr II (Health Services / Oil Palm India), online test, 2 Jun 2026", questions: ph2026_108 },
  { code: "159/2025", year: 2025, kind: "own", exam: E, label: "Pharmacist, 27 Nov 2025", questions: ph2025_159 },
  { code: "019/2025", year: 2025, kind: "own", exam: E, label: "Pharmacist Gr II, 12 Feb 2025", questions: ph2025_019 },
  { code: "133/2021", year: 2021, kind: "own", exam: E, label: "Pharmacist cum Dresser Gr III / Pharmacist Gr II (IMS), 22 Dec 2021", questions: ph2021_133 },
  { code: "003/2021", year: 2021, kind: "own", exam: E, label: "Pharmacist Gr II (SR for SC/ST), Health Services, 4 Jan 2021", questions: ph2021_003 },
  { code: "045/2019", year: 2019, kind: "own", exam: E, label: "Pharmacist Gr II (Health Services / IMS), 6 Sep 2019", questions: ph2019_045 },
];
