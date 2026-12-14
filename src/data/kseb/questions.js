// KSEB Sub Engineer (Electrical) question bank.
// kind "own": 013/2023, the KSEB Sub Engineer (Electrical) exam (final key), and 074/2026, the Sub-Engineer exam for the
// Local Self Government electricity wing of Thrissur (final key), a diploma-level electrical paper on the same topics.
// No questions are reused: no other bank has an electrical engineering section.
import kse2026_074 from "./pyq/kse-2026-074";
import kse2023_013 from "./pyq/kse-2023-013";

export const papers = [
  { code: "074/2026", year: 2026, kind: "own", exam: "Sub Engineer (Thrissur Electricity Wing)", label: "Sub-Engineer, LSG Electricity Wing of Thrissur, 3 Aug 2026", questions: kse2026_074 },
  { code: "013/2023", year: 2023, kind: "own", exam: "KSEB Sub Engineer", label: "Sub Engineer (Electrical), KSEB Ltd, 10 Feb 2023", questions: kse2023_013 },
];
