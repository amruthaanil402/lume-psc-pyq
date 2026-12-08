// Civil Police Officer topics. Kerala PSC recruits Civil Police Officers as Police Constable (Trainee)
// in the Armed Police Battalions; this follows its detailed syllabus for Police Constable (Armed Police
// Battalion) and Woman Police Constable (Woman Police Battalion), total 100 marks. Parts I–V use the LDC
// topic ids (ldc/topics.js) with the same marks as BFO / Fireman; there is no Computer or Important Acts
// section. Part VI is the police special section (20 marks).

export const SYLLABUS_REF =
  "Kerala PSC detailed syllabus, Police Constable (Armed Police Battalion) & Woman Police Constable (Woman Police Battalion)";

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
  { id: "bns", group: "special", name: "Bharatiya Nyaya Sanhita, 2023", ml: "ഭാരതീയ ന്യായ സംഹിത", marks: 4 },
  { id: "bnss", group: "special", name: "Bharatiya Nagarik Suraksha Sanhita, 2023", ml: "ഭാരതീയ നാഗരിക് സുരക്ഷാ സംഹിത", marks: 3 },
  { id: "bsa", group: "special", name: "Bharatiya Sakshya Adhiniyam, 2023", ml: "ഭാരതീയ സാക്ഷ്യ അധിനിയം", marks: 2 },
  { id: "kerala-police-act", group: "special", name: "Kerala Police Act, 2011", ml: "കേരള പോലീസ് ആക്ട്, 2011", marks: 3 },
  { id: "ndps", group: "special", name: "NDPS Act, 1985", ml: "എൻ.ഡി.പി.എസ്. നിയമം, 1985", marks: 2 },
  { id: "pocso", group: "special", name: "POCSO Act, 2012", ml: "പോക്സോ നിയമം, 2012", marks: 2 },
  { id: "it-act", group: "special", name: "The Information Technology Act, 2000", ml: "വിവരസാങ്കേതികവിദ്യാ നിയമം, 2000", marks: 2 },
  { id: "rti", group: "special", name: "Right to Information Act, 2005", ml: "വിവരാവകാശ നിയമം, 2005", marks: 2 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
