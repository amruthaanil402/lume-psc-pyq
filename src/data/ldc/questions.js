// Every question module, one per official Kerala PSC paper.
// kind "own":   an LDC paper (all questions in the LDC syllabus).
// kind "other": another PSC exam; only its questions that fall under an LDC syllabus topic were kept.
import ldc2017_069 from "./pyq/ldc-2017-069";
import ldc2023_034 from "./pyq/ldc-2023-034";
import vfa2023_036 from "./pyq/vfa-2023-036";
import pc2023_127 from "./pyq/pc-2023-127";
import fro2023_244 from "./pyq/fro-2023-244";
import bfo2024_027 from "./pyq/bfo-2024-027";

export const papers = [
  { code: "069/2017", year: 2017, kind: "own", exam: "LDC", label: "LDC 2017", questions: ldc2017_069 },
  { code: "034/2023", year: 2023, kind: "own", exam: "LDC", label: "LDC Main 2023", questions: ldc2023_034 },
  { code: "036/2023", year: 2023, kind: "other", exam: "Village Field Assistant", label: "Village Field Assistant 2023", questions: vfa2023_036 },
  { code: "127/2023", year: 2023, kind: "other", exam: "Police Constable", label: "Police Constable 2023", questions: pc2023_127 },
  { code: "244/2023", year: 2023, kind: "other", exam: "Fire & Rescue Officer", label: "Fire & Rescue Officer 2023", questions: fro2023_244 },
  { code: "027/2024", year: 2024, kind: "other", exam: "Beat Forest Officer", label: "Beat Forest Officer 2024", questions: bfo2024_027 },
];

export const questions = papers.flatMap((p) => p.questions);
