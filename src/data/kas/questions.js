// Kerala Administrative Service (KAS) question bank.
// kind "own":   Kerala PSC's KAS Officer (Junior Time Scale) Trainee preliminary papers, booklet A, final keys:
//               Paper I and Paper II of 14 Jun 2025 (064/2025, 065/2025; English text of the bilingual booklet, Malayalam
//               section of Paper II) and of 22 Feb 2020 (015/2020, 016/2020).
// kind "other": questions from every earlier bank (LDC through LP / UP School Teacher, the HSA Social Science papers, and
//               the Part A questions of the other HSA subjects) whose topic is in this syllabus (mapped with
//               REUSE_TOPIC). Each keeps its own exam name. Papers built twice (127/2023, 244/2023 and 027/2024 in the
//               LDC bank, 036/2023 in the VFA bank) are taken once, from their fuller build.
import kas2025_064 from "./pyq/kas-2025-064";
import kas2025_065 from "./pyq/kas-2025-065";
import kas2020_015 from "./pyq/kas-2020-015";
import kas2020_016 from "./pyq/kas-2020-016";
import { topics, REUSE_TOPIC } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";
import { papers as firemanPapers } from "../fireman/questions";
import { papers as twelfthPapers } from "../twelfth/questions";
import { papers as cpoPapers } from "../cpo/questions";
import { papers as ceoPapers } from "../ceo/questions";
import { papers as typistPapers } from "../typist/questions";
import { papers as veoPapers } from "../veo/questions";
import { papers as degreePapers } from "../degree/questions";
import { papers as secasstPapers } from "../secasst/questions";
import { papers as univPapers } from "../univ/questions";
import { papers as siPapers } from "../si/questions";
import { papers as boardPapers } from "../board/questions";
import { papers as lpupPapers } from "../lpup/questions";
import { papers as hssPapers } from "../hsass/questions";
import { papers as hsnPapers } from "../hsans/questions";
import { papers as hspPapers } from "../hsaps/questions";
import { papers as hsmPapers } from "../hsamaths/questions";
import { papers as hsePapers } from "../hsaeng/questions";
import { papers as hsmlPapers } from "../hsamal/questions";
import { papers as hshiPapers } from "../hsahin/questions";
import { papers as hsarPapers } from "../hsaarb/questions";
import { papers as hssaPapers } from "../hsasan/questions";

const topicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({
  ...p,
  kind: "other",
  questions: p.questions
    .map((q) => (REUSE_TOPIC[q.topic] ? { ...q, topic: REUSE_TOPIC[q.topic] } : q))
    .filter((q) => topicIds.has(q.topic)),
});
const own = (p) => p.kind === "own";
// The HSA subjects other than Social Science share only Part A (renaissance, current affairs) with this syllabus.
const PART_A = new Set(["renaissance", "current-affairs"]);
const partA = (p) => ({ ...p, questions: p.questions.filter((q) => PART_A.has(q.topic)) });

const P1 = "KAS Prelims Paper I";
const P2 = "KAS Prelims Paper II";
export const papers = [
  { code: "064/2025", year: 2025, kind: "own", exam: P1, label: "KAS Officer (Jr Time Scale) Trainee, Prelims Paper I, 14 Jun 2025", questions: kas2025_064 },
  { code: "065/2025", year: 2025, kind: "own", exam: P2, label: "KAS Officer (Jr Time Scale) Trainee, Prelims Paper II, 14 Jun 2025", questions: kas2025_065 },
  { code: "015/2020", year: 2020, kind: "own", exam: P1, label: "KAS Officer (Jr Time Scale) Trainee, Prelims Paper I, 22 Feb 2020", questions: kas2020_015 },
  { code: "016/2020", year: 2020, kind: "own", exam: P2, label: "KAS Officer (Jr Time Scale) Trainee, Prelims Paper II, 22 Feb 2020", questions: kas2020_016 },
  ...ldcPapers.filter((p) => !["127/2023", "244/2023", "027/2024"].includes(p.code)).map(asOther),
  ...vfaPapers.filter((p) => own(p) && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter(own).map(asOther),
  ...firemanPapers.filter(own).map(asOther),
  ...twelfthPapers.filter(own).map(asOther),
  ...cpoPapers.filter(own).map(asOther),
  ...ceoPapers.filter(own).map(asOther),
  ...typistPapers.filter(own).map(asOther),
  ...veoPapers.filter(own).map(asOther),
  ...degreePapers.filter(own).map(asOther),
  ...secasstPapers.filter(own).map(asOther),
  ...univPapers.filter(own).map(asOther),
  ...siPapers.filter(own).map(asOther),
  ...boardPapers.filter(own).map(asOther),
  ...lpupPapers.filter(own).map(asOther),
  ...hssPapers.filter(own).map(asOther),
  ...[...hsnPapers, ...hspPapers, ...hsmPapers, ...hsePapers, ...hsmlPapers, ...hshiPapers, ...hsarPapers, ...hssaPapers].filter(own).map(partA).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
