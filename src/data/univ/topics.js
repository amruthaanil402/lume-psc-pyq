// University Assistant topics, from Kerala PSC's detailed syllabus for the Main Examination for the post of
// Assistant in Universities in Kerala (Cat. 486/2022, 2023-01/assistant___univdersities_in_kerala____main_exam_syllab.pdf),
// 100 marks. It is the only University Assistant syllabus the PSC has published; the 2026 exam (Cat. 454/2025)
// follows the same layout.
// Part I General Knowledge: History 5, Geography 5, Economics 5, Indian Constitution 5, Kerala Governance &
// System of Administration 5, Life Science 3, Physics 3, Chemistry 3, Arts/Literature/Culture/Sports 5,
// Basics of Computer 3, Important Acts (Education Policy, Acts and Commissions) 13.
// Then Current Affairs 15, Simple Arithmetic, Mental Ability & Reasoning 10, General English 10, Malayalam 10.
// Topic ids are the LDC ids, except `education` (the LDC syllabus's Important Acts section is a different list).

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Assistant in Universities in Kerala Main Examination (Cat. 486/2022)";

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
  { id: "kerala-governance", group: "gk", name: "Kerala: Governance & Administration", ml: "കേരളം: ഭരണവും ഭരണസംവിധാനങ്ങളും", marks: 5 },
  { id: "biology-health", group: "gk", name: "Life Science", ml: "ജീവശാസ്ത്രം", marks: 3 },
  { id: "physics", group: "gk", name: "Physics", ml: "ഭൗതികശാസ്ത്രം", marks: 3 },
  { id: "chemistry", group: "gk", name: "Chemistry", ml: "രസതന്ത്രം", marks: 3 },
  { id: "arts-culture", group: "gk", name: "Arts, Literature, Culture & Sports", ml: "കല, സാഹിത്യം, സംസ്കാരം, കായികം", marks: 5 },
  { id: "computer", group: "gk", name: "Basics of Computer", ml: "കമ്പ്യൂട്ടർ: അടിസ്ഥാന വിവരങ്ങൾ", marks: 3 },
  { id: "education", group: "gk", name: "Education Policy, Acts & Commissions", ml: "വിദ്യാഭ്യാസ നയങ്ങൾ, നിയമങ്ങൾ, കമ്മീഷനുകൾ", marks: 13 },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marks: 15 },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic, Mental Ability & Reasoning", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marks: 10 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 10 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 10 },
];

// Reused questions from other banks are re-filed where their topic id differs. The Kerala governance section of
// this syllabus covers commissions, disaster management, e-governance, welfare, rural employment and
// administrative law, so the civics-type topics of other exams go there. Mixed science topics
// (physical-science, science-tech) can't be split by subject and are dropped.
export const REUSE_TOPIC = {
  civics: "kerala-governance",
  rti: "kerala-governance",
  "rural-development": "kerala-governance",
  administration: "kerala-governance",
  "disaster-management": "kerala-governance",
  "e-governance": "kerala-governance",
  "kerala-model": "kerala-governance",
  "kerala-economy": "economics",
  sports: "arts-culture",
  "it-act": "computer",
  "ms-word": "computer",
  "ms-excel": "computer",
  powerpoint: "computer",
};
