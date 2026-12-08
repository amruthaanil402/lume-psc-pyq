// Civil Police Officer question bank.
// kind "own":   a Police Constable paper (official Kerala PSC paper and final key), police special section
//               included. 127/2023 is also in the LDC bank, which uses only its LDC-syllabus questions;
//               here its IPC / CrPC / Evidence Act questions stay out (those laws were replaced in 2024).
// kind "other": questions from the LDC, VFA, BFO, Fireman and 12th Prelims banks whose topic is in the
//               CPO syllabus. Parts I–V use the LDC topic ids, so those questions fit as they are; the
//               RTI and POCSO questions filed under other topics there are re-filed below by id. Computer,
//               other acts, forestry, fire-service and first-aid questions are left out. Each keeps its
//               own exam name.
import pc2026_058 from "./pyq/pc-2026-058";
import pc2023_127 from "./pyq/pc-2023-127";
import { topics } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";
import { papers as firemanPapers } from "../fireman/questions";
import { papers as twelfthPapers } from "../twelfth/questions";

const REFILE = {
  rti: [
    "ldc-2023-034-q064", "vfa-2023-036-q064", "vfa-2025-032-q028", "vfa-2025-032-q066", "vfa-2026-085-q064",
    "vfa-2026-094-q064", "vfa-2026-094-q065", "bfo-2025-172-q022", "p12-2022-080-q013", "p12-2022-084-q015",
  ],
  pocso: ["ldc-2023-034-q068", "vfa-2023-036-q068", "vfa-2025-032-q064", "vfa-2026-085-q065"],
};
const refiled = Object.fromEntries(Object.entries(REFILE).flatMap(([topic, ids]) => ids.map((id) => [id, topic])));

const cpoTopicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (refiled[q.id] ? { ...q, topic: refiled[q.id] } : q))
    .filter((q) => cpoTopicIds.has(q.topic)),
});

export const papers = [
  { code: "058/2026", year: 2026, kind: "own", exam: "Police Constable", label: "Police Constable (Trainee) APB / Woman Police Constable, 20 Jun 2026", questions: pc2026_058 },
  { code: "127/2023", year: 2023, kind: "own", exam: "Police Constable", label: "Police Constable (Armed Police Battalion), 22 Jul 2023", questions: pc2023_127 },
  // LDC bank, minus the papers whose fuller builds come in below (127/2023 above, 244/2023 Fireman, 027/2024 BFO)
  ...ldcPapers.filter((p) => !["127/2023", "244/2023", "027/2024"].includes(p.code)).map(asOther),
  ...vfaPapers.filter((p) => p.kind === "own" && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter((p) => p.kind === "own").map(asOther),
  ...firemanPapers.filter((p) => p.kind === "own").map(asOther),
  ...twelfthPapers.filter((p) => p.kind === "own").map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
