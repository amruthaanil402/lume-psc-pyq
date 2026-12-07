// Beat Forest Officer topics, from Kerala PSC's detailed syllabus for Beat Forest Officer (Forest
// Department), total 100 marks. Parts I–V use the LDC topic ids (ldc/topics.js) with the BFO marks;
// the BFO syllabus has no Computer or Important Acts section. Part VI is the BFO special section.

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Beat Forest Officer (Forest Department)";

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
  { id: "forest", group: "special", name: "Forest", ml: "വനം", marks: 6 },
  { id: "wildlife", group: "special", name: "Wildlife", ml: "വന്യജീവി", marks: 7 },
  { id: "forest-conservation", group: "special", name: "Conservation of Forest & Wildlife", ml: "വന-വന്യജീവി സംരക്ഷണം", marks: 5 },
  { id: "it-act", group: "special", name: "The Information Technology Act, 2000", ml: "വിവരസാങ്കേതികവിദ്യാ നിയമം, 2000", marks: 2 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
