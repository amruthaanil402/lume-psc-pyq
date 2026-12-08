// Civil Excise Officer topics, from Kerala PSC's detailed syllabus for Civil Excise Officer (Trainee),
// Excise Department, total 100 marks. Parts I–V use the LDC topic ids (ldc/topics.js) with the same marks as
// BFO / Fireman / CPO; there is no Computer or Important Acts section. Part VI is the excise special section.

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Civil Excise Officer (Trainee), Excise Department";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge" },
  { id: "ca", label: "Part II · Current Affairs" },
  { id: "maths", label: "Part III · Arithmetic & Mental Ability" },
  { id: "english", label: "Part IV · General English" },
  { id: "malayalam", label: "Part V · Regional Language" },
  { id: "special", label: "Part VI · Special Topics" },
];

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marks: 5 },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marks: 5 },
  { id: "economics", group: "gk", name: "Economics", ml: "ധനതത്വശാസ്ത്രം", marks: 5 },
  { id: "constitution", group: "gk", name: "Indian Constitution", ml: "ഇന്ത്യൻ ഭരണഘടന", marks: 8 },
  { id: "kerala-governance", group: "gk", name: "Kerala: Governance & Administration", ml: "കേരളം: ഭരണവും ഭരണസംവിധാനങ്ങളും", marks: 3 },
  { id: "biology-health", group: "gk", name: "Biology & Public Health", ml: "ജീവശാസ്ത്രവും പൊതുജനാരോഗ്യവും", marks: 4 },
  { id: "physics", group: "gk", name: "Physics", ml: "ഭൗതികശാസ്ത്രം", marks: 3 },
  { id: "chemistry", group: "gk", name: "Chemistry", ml: "രസതന്ത്രം", marks: 3 },
  { id: "arts-culture", group: "gk", name: "Arts, Sports, Literature & Culture", ml: "കല, കായികം, സാഹിത്യം, സംസ്കാരം", marks: 4 },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marks: 10 },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic, Mental Ability & Reasoning", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marks: 10 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 10 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 10 },
  { id: "abkari", group: "special", name: "The Abkari Act", ml: "അബ്കാരി നിയമം", marks: 4 },
  { id: "ndps", group: "special", name: "NDPS Act, 1985", ml: "എൻ.ഡി.പി.എസ്. നിയമം, 1985", marks: 2 },
  { id: "distillery", group: "special", name: "Distillery & Warehouse Rules, 1968", ml: "ഡിസ്റ്റിലറി & വെയർഹൗസ് ചട്ടങ്ങൾ, 1968", marks: 3 },
  { id: "foreign-liquor", group: "special", name: "Foreign Liquor Rules", ml: "വിദേശമദ്യ ചട്ടങ്ങൾ", marks: 3 },
  { id: "cotpa", group: "special", name: "COTPA (Tobacco Products Act)", ml: "പുകയില ഉൽപ്പന്ന നിയമം (COTPA)", marks: 3 },
  { id: "anti-alcoholism", group: "special", name: "Campaign against Alcoholism & Vimukthi", ml: "ലഹരിവിരുദ്ധ പ്രചാരണം, വിമുക്തി", marks: 3 },
  { id: "it-act", group: "special", name: "The Information Technology Act, 2000", ml: "വിവരസാങ്കേതികവിദ്യാ നിയമം, 2000", marks: 2 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
