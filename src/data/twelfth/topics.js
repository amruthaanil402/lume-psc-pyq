// 12th Level Preliminary Exam topics, from Kerala PSC's detailed syllabus for the Plus Two Level
// Common Preliminary Examination 2022, total 100 marks:
// Part I General Knowledge (ten sections × 5 marks), Part II Simple Arithmetic & Mental Ability 20,
// Part III General English 20, Part IV Regional Language 10.
// Topic ids follow the LDC ids where the section is the same. Two sections are wider than one LDC topic:
// "civics" (public administration, elections, RTI, human rights, consumer protection, welfare) takes
// LDC Kerala governance and Important Acts questions, and "physical-science" takes Physics and
// Chemistry (see REUSE_TOPIC below).

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Plus Two Level Common Preliminary Examination 2022";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge & Current Affairs" },
  { id: "maths", label: "Part II · Simple Arithmetic & Mental Ability" },
  { id: "english", label: "Part III · General English" },
  { id: "malayalam", label: "Part IV · Regional Language" },
];

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marks: 5 },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marks: 5 },
  { id: "civics", group: "gk", name: "Public Administration, Civics & Rights", ml: "പൊതുഭരണവും പൗരധർമ്മവും", marks: 5 },
  { id: "economics", group: "gk", name: "Economics", ml: "ധനതത്വശാസ്ത്രം", marks: 5 },
  { id: "constitution", group: "gk", name: "Indian Constitution", ml: "ഇന്ത്യൻ ഭരണഘടന", marks: 5 },
  { id: "biology-health", group: "gk", name: "Biology", ml: "ജീവശാസ്ത്രം", marks: 5 },
  { id: "physical-science", group: "gk", name: "Physics & Chemistry", ml: "ഭൗതികശാസ്ത്രവും രസതന്ത്രവും", marks: 5 },
  { id: "computer", group: "gk", name: "Computer Science", ml: "കമ്പ്യൂട്ടർ", marks: 5 },
  { id: "arts-culture", group: "gk", name: "Arts, Sports & Literature", ml: "കല, കായികം, സാഹിത്യം", marks: 5 },
  { id: "current-affairs", group: "gk", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marks: 5 },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic & Mental Ability", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marks: 20 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 20 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 10 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));

// Topic of a question reused from another bank (LDC-family topic ids) → 12th-level topic id.
// Ids not listed here are used as they are if the 12th-level syllabus has them; others are dropped
// (forestry, fire service, first aid).
export const REUSE_TOPIC = {
  "kerala-governance": "civics",
  "important-acts": "civics",
  physics: "physical-science",
  chemistry: "physical-science",
  "it-act": "computer",
};
