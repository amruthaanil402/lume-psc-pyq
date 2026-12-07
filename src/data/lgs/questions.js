// Every LGS question module, one per official Kerala PSC paper (all kind "own": LGS exams).
// 019/2024 is the Kerala universities' LGS exam (Cat. 697/2022); the other three are
// "Last Grade Servants – Various" (Cat. 535/2023), held district-wise in 2024.
import lgs2024_019 from "./pyq/lgs-2024-019";
import lgs2024_151 from "./pyq/lgs-2024-151";
import lgs2024_165 from "./pyq/lgs-2024-165";
import lgs2024_174 from "./pyq/lgs-2024-174";
import { papers as fromLdcBank } from "./fromLdcBank";

// LGS papers first, then the LGS-syllabus questions already in the LDC bank (kind "other").
export const papers = [
  { code: "019/2024", year: 2024, kind: "own", exam: "University LGS", label: "University LGS 2024", questions: lgs2024_019 },
  { code: "151/2024", year: 2024, kind: "own", exam: "LGS", label: "LGS 2024 (Kollam, Palakkad, Wayanad, Kasaragod)", questions: lgs2024_151 },
  { code: "165/2024", year: 2024, kind: "own", exam: "LGS", label: "LGS 2024 (Pathanamthitta, Idukki, Malappuram, Kannur)", questions: lgs2024_165 },
  { code: "174/2024", year: 2024, kind: "own", exam: "LGS", label: "LGS 2024 (Alappuzha, Ernakulam, Kozhikode)", questions: lgs2024_174 },
  ...fromLdcBank,
];

export const questions = papers.flatMap((p) => p.questions);
