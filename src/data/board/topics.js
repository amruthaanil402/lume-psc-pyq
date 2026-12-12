// Company / Corporation / Board Assistant topics, from Kerala PSC's detailed syllabus for the Degree Level Main
// Examination 2022 for Jr. Assistant / Cashier / Assistant Gr. II / Clerk Gr. I / Time Keeper Gr. II / Sr. Assistant /
// Assistant / Jr. Clerk in KSFE / KSEB / KMML / KELTRON etc. (Cat. 26/2022, inline-files/IV.  Jr. Asast, Cashier-KSFE.pdf),
// 100 marks.
// Part I General Knowledge: History 5, Geography 5, Economics 5, Indian Constitution 5, Kerala Governance & System
// of Administration 10, Life Science & Public Health 6, Physics 3, Chemistry 3, Arts/Literature/Culture/Sports 5,
// Basics of Computer 3, Important Acts 5. Then Current Affairs 15, Simple Arithmetic, Mental Ability & Reasoning 10,
// General English 10, Regional Language 10. Topic ids are the LDC ids (same sections).

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Degree Level Main Examination 2022 for Assistant posts in KSFE / KSEB / KMML / KELTRON etc. (Cat. 26/2022)";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge" },
  { id: "ca", label: "Part II · Current Affairs" },
  { id: "maths", label: "Part III · Arithmetic & Mental Ability" },
  { id: "english", label: "Part IV · General English" },
  { id: "malayalam", label: "Part V · Regional Language" },
];

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marks: 5 },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marks: 5 },
  { id: "economics", group: "gk", name: "Economics", ml: "ധനതത്വശാസ്ത്രം", marks: 5 },
  { id: "constitution", group: "gk", name: "Indian Constitution", ml: "ഇന്ത്യൻ ഭരണഘടന", marks: 5 },
  { id: "kerala-governance", group: "gk", name: "Kerala: Governance & Administration", ml: "കേരളം: ഭരണവും ഭരണസംവിധാനങ്ങളും", marks: 10 },
  { id: "biology-health", group: "gk", name: "Life Science & Public Health", ml: "ജീവശാസ്ത്രവും പൊതുജനാരോഗ്യവും", marks: 6 },
  { id: "physics", group: "gk", name: "Physics", ml: "ഭൗതികശാസ്ത്രം", marks: 3 },
  { id: "chemistry", group: "gk", name: "Chemistry", ml: "രസതന്ത്രം", marks: 3 },
  { id: "arts-culture", group: "gk", name: "Arts, Literature, Culture & Sports", ml: "കല, സാഹിത്യം, സംസ്കാരം, കായികം", marks: 5 },
  { id: "computer", group: "gk", name: "Basics of Computer", ml: "കമ്പ്യൂട്ടർ: അടിസ്ഥാന വിവരങ്ങൾ", marks: 3 },
  { id: "important-acts", group: "gk", name: "Important Acts", ml: "പ്രധാന നിയമങ്ങൾ", marks: 5 },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marks: 15 },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic, Mental Ability & Reasoning", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marks: 10 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 10 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 10 },
];

// Reused questions from other banks are re-filed where their topic id differs. This syllabus's Kerala governance
// section covers commissions, disaster management, e-governance, welfare and administrative law; its Important
// Acts section lists RTI, POCSO and the other welfare and anti-corruption acts.
export const REUSE_TOPIC = {
  civics: "kerala-governance",
  "rural-development": "kerala-governance",
  administration: "kerala-governance",
  "disaster-management": "kerala-governance",
  "e-governance": "kerala-governance",
  "kerala-model": "kerala-governance",
  rti: "important-acts",
  pocso: "important-acts",
  "kerala-economy": "economics",
  sports: "arts-culture",
  "it-act": "computer",
  "ms-word": "computer",
  "ms-excel": "computer",
  powerpoint: "computer",
  cyber: "computer",
};
