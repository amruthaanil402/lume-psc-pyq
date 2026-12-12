// Sub Inspector of Police topics, from Kerala PSC's detailed syllabus for the Main Examination of Sub Inspector of
// Police (Trainee) and Armed Police Sub Inspector (Trainee) (2025-01/_SI_of_police_exam- Main syllabus.pdf), 100 marks.
// Part I General Knowledge: History 3, Geography 3, Economics 3, Kerala Governance & System of Administration 5,
// Life Science & Public Health 6. Then Current Affairs 5, Simple Arithmetic, Mental Ability & Reasoning 10,
// General English 10, Malayalam 10.
// Part VI Special Topics including the Indian Constitution (45): BNS 5, BNSS 5, BSA 5, RTI Act 3, Indian
// Constitution 7, IT Act 3, Basics of IT & Cyber Crimes 7, Basics of Human Psychology 10.
// Topic ids follow the LDC and CPO ids where the section is the same.

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Sub Inspector of Police (Trainee) / Armed Police Sub Inspector Main Examination";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge" },
  { id: "ca", label: "Part II · Current Affairs" },
  { id: "maths", label: "Part III · Arithmetic & Mental Ability" },
  { id: "english", label: "Part IV · General English" },
  { id: "malayalam", label: "Part V · Regional Language" },
  { id: "special", label: "Part VI · Special Topics" },
];

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marks: 3 },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marks: 3 },
  { id: "economics", group: "gk", name: "Economics", ml: "ധനതത്വശാസ്ത്രം", marks: 3 },
  { id: "kerala-governance", group: "gk", name: "Kerala: Governance & Administration", ml: "കേരളം: ഭരണവും ഭരണസംവിധാനങ്ങളും", marks: 5 },
  { id: "biology-health", group: "gk", name: "Life Science & Public Health", ml: "ജീവശാസ്ത്രവും പൊതുജനാരോഗ്യവും", marks: 6 },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marks: 5 },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic, Mental Ability & Reasoning", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marks: 10 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 10 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 10 },
  { id: "bns", group: "special", name: "Bharatiya Nyaya Sanhita, 2023", ml: "ഭാരതീയ ന്യായ സംഹിത", marks: 5 },
  { id: "bnss", group: "special", name: "Bharatiya Nagarik Suraksha Sanhita, 2023", ml: "ഭാരതീയ നാഗരിക് സുരക്ഷാ സംഹിത", marks: 5 },
  { id: "bsa", group: "special", name: "Bharatiya Sakshya Adhiniyam, 2023", ml: "ഭാരതീയ സാക്ഷ്യ അധിനിയം", marks: 5 },
  { id: "rti", group: "special", name: "Right to Information Act, 2005", ml: "വിവരാവകാശ നിയമം, 2005", marks: 3 },
  { id: "constitution", group: "special", name: "Indian Constitution", ml: "ഇന്ത്യൻ ഭരണഘടന", marks: 7 },
  { id: "it-act", group: "special", name: "The Information Technology Act, 2000", ml: "വിവരസാങ്കേതികവിദ്യാ നിയമം, 2000", marks: 3 },
  { id: "cyber", group: "special", name: "Basics of IT & Cyber Crimes", ml: "ഐടി അടിസ്ഥാനങ്ങളും സൈബർ കുറ്റകൃത്യങ്ങളും", marks: 7 },
  { id: "psychology", group: "special", name: "Basics of Human Psychology", ml: "മനഃശാസ്ത്രം: അടിസ്ഥാന വിവരങ്ങൾ", marks: 10 },
];

// Reused questions from other banks are re-filed where their topic id differs. This syllabus's Kerala governance
// section (commissions, disaster management, e-governance, welfare, rural employment, administrative law) is the
// same as University Assistant's, so the civics-type topics of other exams go there.
export const REUSE_TOPIC = {
  civics: "kerala-governance",
  "rural-development": "kerala-governance",
  administration: "kerala-governance",
  "disaster-management": "kerala-governance",
  "e-governance": "kerala-governance",
  "kerala-model": "kerala-governance",
  "kerala-economy": "economics",
};
