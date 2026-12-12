// Degree Level Preliminary Exam topics, from Kerala PSC's detailed syllabus for the Degree Level Common
// Preliminary Examination 2025 (2025-01/degree_level_preliminary_revised_latest_.pdf), total 100 marks:
// Part I General Knowledge (History 10, Geography 5, Economics 5, Civics 5, Indian Constitution 5,
// Arts, Literature, Culture & Sports 10, Basics of Computer 5, Science & Technology 5),
// Part II Simple Arithmetic, Mental Ability & Reasoning 20, Part III General English 20,
// Part IV Regional Language 10.
// The syllabus has no current-affairs section of its own: "Current Affairs related to relevant topic" is
// listed under each section, so Current Affairs has no marks (marksNote).
// Topic ids follow the LDC ids where the section is the same. Wider sections take several LDC-family
// topics when questions are reused (see REUSE_TOPIC below).

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Degree Level Common Preliminary Examination 2025";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge" },
  { id: "maths", label: "Part II · Simple Arithmetic, Mental Ability & Reasoning" },
  { id: "english", label: "Part III · General English" },
  { id: "malayalam", label: "Part IV · Regional Language" },
];

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marks: 10 },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marks: 5 },
  { id: "economics", group: "gk", name: "Economics", ml: "ധനതത്വശാസ്ത്രം", marks: 5 },
  { id: "civics", group: "gk", name: "Civics & Public Administration", ml: "പൗരധർമ്മവും പൊതുഭരണവും", marks: 5 },
  { id: "constitution", group: "gk", name: "Indian Constitution", ml: "ഇന്ത്യൻ ഭരണഘടന", marks: 5 },
  { id: "arts-culture", group: "gk", name: "Arts, Literature, Culture & Sports", ml: "കല, സാഹിത്യം, സംസ്കാരം, കായികം", marks: 10 },
  { id: "computer", group: "gk", name: "Basics of Computer", ml: "കമ്പ്യൂട്ടർ: അടിസ്ഥാന വിവരങ്ങൾ", marks: 5 },
  { id: "science-tech", group: "gk", name: "Science & Technology", ml: "ശാസ്ത്രവും സാങ്കേതികവിദ്യയും", marks: 5 },
  { id: "current-affairs", group: "gk", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Within each section" },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic, Mental Ability & Reasoning", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marks: 20 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 20 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 10 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));

// Topic of a question reused from another bank → Degree Prelims topic id.
// Ids not listed here are used as they are if the degree syllabus has them; others are dropped
// (forestry, fire service, first aid, police and excise law, typewriting).
export const REUSE_TOPIC = {
  "kerala-governance": "civics",
  "important-acts": "civics",
  rti: "civics",
  "rural-development": "civics", // the civics section lists rural employment policies and welfare
  "biology-health": "science-tech",
  physics: "science-tech",
  chemistry: "science-tech",
  "physical-science": "science-tech",
  "it-act": "computer",
  "ms-word": "computer",
  "ms-excel": "computer",
  powerpoint: "computer",
};
