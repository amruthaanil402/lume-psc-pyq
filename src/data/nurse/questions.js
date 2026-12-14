// Staff Nurse Grade II question bank.
// kind "own": Kerala PSC's Staff Nurse Gr II papers (English medium, GNM syllabus), booklet A:
//   087/2025, 18 Jul 2025 (final key); 045/2024, 29 Apr 2024 (final key);
//   222/2023, 9 Nov 2023 and 132/2021, 19 Dec 2021 (provisional keys: no final key is on the PSC site).
// No questions are reused from other banks: the whole syllabus is nursing, and no other bank has a nursing section.
import sn2025_087 from "./pyq/sn-2025-087";
import sn2024_045 from "./pyq/sn-2024-045";
import sn2023_222 from "./pyq/sn-2023-222";
import sn2021_132 from "./pyq/sn-2021-132";

const E = "Staff Nurse";
export const papers = [
  { code: "087/2025", year: 2025, kind: "own", exam: E, label: "Staff Nurse Gr II / Nurse Gr II, 18 Jul 2025", questions: sn2025_087 },
  { code: "045/2024", year: 2024, kind: "own", exam: E, label: "Staff Nurse Gr II / Junior Male Nurse, 29 Apr 2024", questions: sn2024_045 },
  { code: "222/2023", year: 2023, kind: "own", exam: E, label: "Staff Nurse Gr II (Health Services), 9 Nov 2023", questions: sn2023_222 },
  { code: "132/2021", year: 2021, kind: "own", exam: E, label: "Staff Nurse Gr II (Medical Education), 19 Dec 2021", questions: sn2021_132 },
];
