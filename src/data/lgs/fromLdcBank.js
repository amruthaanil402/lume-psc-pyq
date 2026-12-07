// LGS-syllabus questions that are already in the LDC bank (LDC papers and other PSC exams),
// re-filed under LGS topics. The questions themselves stay in src/data/ldc/pyq/ (no copies);
// only their topic changes here. In the LGS bank these papers are kind "other" and keep
// their own exam name in the question badge.
// Left out on purpose: ancient/medieval/world history, world and physical geography,
// local-body and court procedure, Kerala schemes, literature and arts, acts other than
// human rights / RTI, cell biology, interest, geometry and progressions (none of these are
// in the LGS syllabus, Cat. 66/2022).
import { papers as ldcPapers } from "../ldc/questions";

const ids = (list) => list.trim().split(/\s+/);
const groups = {
  "india-history": ids(`
    bfo-2024-027-q001 bfo-2024-027-q003 bfo-2024-027-q005
    fro-2023-244-q001 fro-2023-244-q002 fro-2023-244-q004
    ldc-2017-069-q011 ldc-2017-069-q018 ldc-2017-069-q019
    ldc-2023-034-q003 ldc-2023-034-q004
    pc-2023-127-q002 pc-2023-127-q003 pc-2023-127-q006
    vfa-2023-036-q001`),
  "kerala-renaissance": ids(`
    ldc-2023-034-q001 ldc-2023-034-q053
    pc-2023-127-q004 pc-2023-127-q049
    vfa-2023-036-q006`),
  "india-geography": ids(`
    bfo-2024-027-q009 bfo-2024-027-q011 bfo-2024-027-q081
    fro-2023-244-q010 fro-2023-244-q011 fro-2023-244-q012
    ldc-2017-069-q002 ldc-2017-069-q009 ldc-2017-069-q010
    ldc-2023-034-q009 ldc-2023-034-q011 ldc-2023-034-q017 ldc-2023-034-q041
    pc-2023-127-q010 pc-2023-127-q011 pc-2023-127-q012 pc-2023-127-q013 pc-2023-127-q014
    vfa-2023-036-q007 vfa-2023-036-q008 vfa-2023-036-q012 vfa-2023-036-q017`),
  kerala: ids(`
    bfo-2024-027-q088 bfo-2024-027-q091 bfo-2024-027-q092
    fro-2023-244-q003 fro-2023-244-q009
    ldc-2017-069-q001 ldc-2017-069-q005 ldc-2017-069-q007 ldc-2017-069-q027 ldc-2017-069-q028
    ldc-2023-034-q010 ldc-2023-034-q027 ldc-2023-034-q031 ldc-2023-034-q034
    vfa-2023-036-q056`),
  civics: ids(`
    bfo-2024-027-q019 bfo-2024-027-q023 bfo-2024-027-q024 bfo-2024-027-q026
    fro-2023-244-q026 fro-2023-244-q028
    ldc-2017-069-q014 ldc-2017-069-q015 ldc-2017-069-q020 ldc-2017-069-q026
    ldc-2023-034-q020 ldc-2023-034-q026 ldc-2023-034-q028 ldc-2023-034-q030 ldc-2023-034-q033
    ldc-2023-034-q064 ldc-2023-034-q066 ldc-2023-034-q070
    pc-2023-127-q023 pc-2023-127-q024 pc-2023-127-q025 pc-2023-127-q026 pc-2023-127-q027
    pc-2023-127-q030 pc-2023-127-q031 pc-2023-127-q081 pc-2023-127-q089
    vfa-2023-036-q020 vfa-2023-036-q023 vfa-2023-036-q024 vfa-2023-036-q026 vfa-2023-036-q064
    vfa-2023-036-q070`),
  "current-affairs": ids(`
    bfo-2024-027-q006 bfo-2024-027-q012 bfo-2024-027-q025 bfo-2024-027-q036 bfo-2024-027-q037`),
  "natural-science": ids(`
    bfo-2024-027-q032 bfo-2024-027-q033 bfo-2024-027-q034
    fro-2023-244-q032 fro-2023-244-q034 fro-2023-244-q037 fro-2023-244-q090 fro-2023-244-q092
    fro-2023-244-q093
    ldc-2017-069-q041 ldc-2017-069-q042 ldc-2017-069-q043 ldc-2017-069-q044 ldc-2017-069-q045
    ldc-2017-069-q046 ldc-2017-069-q047 ldc-2017-069-q048 ldc-2017-069-q049 ldc-2017-069-q050
    ldc-2023-034-q012 ldc-2023-034-q035 ldc-2023-034-q036 ldc-2023-034-q037 ldc-2023-034-q038
    ldc-2023-034-q039 ldc-2023-034-q040
    pc-2023-127-q032 pc-2023-127-q034 pc-2023-127-q035 pc-2023-127-q036
    vfa-2023-036-q011 vfa-2023-036-q034 vfa-2023-036-q035 vfa-2023-036-q036 vfa-2023-036-q037
    vfa-2023-036-q038 vfa-2023-036-q039 vfa-2023-036-q040`),
  "physical-science": ids(`
    bfo-2024-027-q038 bfo-2024-027-q040 bfo-2024-027-q041 bfo-2024-027-q042 bfo-2024-027-q043
    bfo-2024-027-q044 bfo-2024-027-q045
    fro-2023-244-q038 fro-2023-244-q039 fro-2023-244-q042 fro-2023-244-q044 fro-2023-244-q045
    fro-2023-244-q081 fro-2023-244-q085 fro-2023-244-q087
    ldc-2017-069-q031 ldc-2017-069-q032 ldc-2017-069-q033 ldc-2017-069-q034 ldc-2017-069-q035
    ldc-2017-069-q036 ldc-2017-069-q037 ldc-2017-069-q038 ldc-2017-069-q040
    ldc-2023-034-q042 ldc-2023-034-q043 ldc-2023-034-q044 ldc-2023-034-q045 ldc-2023-034-q046
    ldc-2023-034-q047 ldc-2023-034-q049 ldc-2023-034-q051
    pc-2023-127-q038 pc-2023-127-q039 pc-2023-127-q040 pc-2023-127-q044
    vfa-2023-036-q042 vfa-2023-036-q043 vfa-2023-036-q044 vfa-2023-036-q047 vfa-2023-036-q048
    vfa-2023-036-q049 vfa-2023-036-q051`),
  arithmetic: ids(`
    bfo-2024-027-q054 bfo-2024-027-q059
    fro-2023-244-q052 fro-2023-244-q055 fro-2023-244-q056 fro-2023-244-q059
    ldc-2017-069-q054 ldc-2017-069-q056 ldc-2017-069-q061 ldc-2017-069-q062 ldc-2017-069-q063
    ldc-2017-069-q064
    ldc-2023-034-q071 ldc-2023-034-q072 ldc-2023-034-q074
    pc-2023-127-q051 pc-2023-127-q054 pc-2023-127-q058
    vfa-2023-036-q073 vfa-2023-036-q075 vfa-2023-036-q080`),
  "mental-ability": ids(`
    bfo-2024-027-q055 bfo-2024-027-q057 bfo-2024-027-q058
    fro-2023-244-q053 fro-2023-244-q057
    ldc-2017-069-q059 ldc-2017-069-q066 ldc-2017-069-q067 ldc-2017-069-q068 ldc-2017-069-q069
    ldc-2023-034-q076 ldc-2023-034-q077 ldc-2023-034-q079 ldc-2023-034-q080
    pc-2023-127-q052 pc-2023-127-q056 pc-2023-127-q059 pc-2023-127-q060`),
};

export const lgsTopicById = Object.fromEntries(
  Object.entries(groups).flatMap(([topic, list]) => list.map((id) => [id, topic])),
);

export const papers = ldcPapers
  .map((p) => ({
    ...p,
    kind: "other",
    questions: p.questions.filter((q) => lgsTopicById[q.id]).map((q) => ({ ...q, topic: lgsTopicById[q.id] })),
  }))
  .filter((p) => p.questions.length > 0);
