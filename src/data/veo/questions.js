// Village Extension Officer question bank.
// kind "own":   a Village Extension Officer Gr II paper (official Kerala PSC paper and final key).
// kind "other": questions from the LDC, VFA, BFO, Fireman, CPO, CEO and LD Typist banks whose topic is in the VEO
//               list (the LDC general-knowledge topics, current affairs, arithmetic, English, Malayalam). Each keeps
//               its own exam name. The 12th Prelims papers are not reused: their civics and Physics & Chemistry
//               topics don't map onto the LDC ids one to one.
import veo2021_136 from "./pyq/veo-2021-136";
import veo2019_071 from "./pyq/veo-2019-071";
import veo2019_062 from "./pyq/veo-2019-062";
import { topics } from "./topics";
import { papers as ldcPapers } from "../ldc/questions";
import { papers as vfaPapers } from "../vfa/questions";
import { papers as bfoPapers } from "../bfo/questions";
import { papers as firemanPapers } from "../fireman/questions";
import { papers as cpoPapers } from "../cpo/questions";
import { papers as ceoPapers } from "../ceo/questions";
import { papers as typistPapers } from "../typist/questions";

const veoTopicIds = new Set(topics.map((t) => t.id));
const asOther = (p) => ({ ...p, kind: "other", questions: p.questions.filter((q) => veoTopicIds.has(q.topic)) });
const own = (p) => p.kind === "own";

export const papers = [
  { code: "136/2021", year: 2021, kind: "own", exam: "Village Extension Officer", label: "Village Extension Officer Gr II (SSLC Level Main), 27 Dec 2021", questions: veo2021_136 },
  { code: "071/2019", year: 2019, kind: "own", exam: "Village Extension Officer", label: "Village Extension Officer Gr II, 14 Dec 2019", questions: veo2019_071 },
  { code: "062/2019", year: 2019, kind: "own", exam: "Village Extension Officer", label: "Village Extension Officer Gr II, 23 Nov 2019", questions: veo2019_062 },
  // LDC bank, minus the papers whose fuller builds come in below (127/2023 CPO, 244/2023 Fireman, 027/2024 BFO)
  ...ldcPapers.filter((p) => !["127/2023", "244/2023", "027/2024"].includes(p.code)).map(asOther),
  ...vfaPapers.filter((p) => own(p) && p.code !== "036/2023").map(asOther),
  ...bfoPapers.filter(own).map(asOther),
  ...firemanPapers.filter(own).map(asOther),
  ...cpoPapers.filter(own).map(asOther),
  ...ceoPapers.filter(own).map(asOther),
  ...typistPapers.filter(own).map(asOther),
];

export const questions = papers.flatMap((p) => p.questions);
