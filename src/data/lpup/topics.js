// LP / UP School Teacher topics, from Kerala PSC's detailed syllabi for L P School Teacher (Malayalam Medium, Cat.
// 212/2023 etc., 2024-01/lp_school_teacher__syllabus.pdf) and U P School Teacher (Cat. 707/2023,
// 2024-01/__up_school_teacher__syllabus.pdf). The two syllabi have the same sections and marks, 100 in all:
// Part I(i) History 10 (Kerala history and renaissance, freedom struggle, independent India, world civilisations);
// Part I(ii) Geography, Economics, Political Science (Indian Constitution) and Sociology, 5 together;
// Part II Physics 7, Chemistry 7, Biology 6; each of these five parts also has 2 marks of current affairs (10 in all);
// Part III Simple Arithmetic 15; Part IV Education & Child Psychology 20; Part V General English 10 (with pedagogy of
// English); Part VI Malayalam 10 (with pedagogy of Malayalam). Topic ids are the LDC ids where they match.

export const SYLLABUS_REF = "Kerala PSC detailed syllabi, L P School Teacher (Cat. 212/2023 etc.) and U P School Teacher (Cat. 707/2023), Malayalam medium";

export const topicGroups = [
  { id: "gk", label: "Parts I–II · Social Science & Science" },
  { id: "ca", label: "Current Affairs" },
  { id: "maths", label: "Part III · Simple Arithmetic" },
  { id: "pedagogy", label: "Part IV · Education & Child Psychology" },
  { id: "english", label: "Part V · General English" },
  { id: "malayalam", label: "Part VI · Malayalam" },
];

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marks: 10 },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marksNote: "Part of 5 marks" },
  { id: "economics", group: "gk", name: "Economics", ml: "സാമ്പത്തികശാസ്ത്രം", marksNote: "Part of 5 marks" },
  { id: "constitution", group: "gk", name: "Political Science: Indian Constitution", ml: "രാഷ്ട്രതന്ത്രശാസ്ത്രം: ഇന്ത്യൻ ഭരണഘടന", marksNote: "Part of 5 marks" },
  { id: "sociology", group: "gk", name: "Sociology", ml: "സമൂഹശാസ്ത്രം", marksNote: "Part of 5 marks" },
  { id: "physics", group: "gk", name: "Physics", ml: "ഭൗതികശാസ്ത്രം", marks: 7 },
  { id: "chemistry", group: "gk", name: "Chemistry", ml: "രസതന്ത്രം", marks: 7 },
  { id: "biology-health", group: "gk", name: "Biology", ml: "ജീവശാസ്ത്രം", marks: 6 },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marks: 10 },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic", ml: "ലഘുഗണിതം", marks: 15 },
  { id: "pedagogy", group: "pedagogy", name: "Education & Child Psychology", ml: "വിദ്യാഭ്യാസ മനഃശാസ്ത്രവും ശിശുമനഃശാസ്ത്രവും", marks: 20 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 10 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 10 },
];

// Reused questions from other banks are re-filed where their topic id differs. University Assistant's education
// section (commissions, NPE, NEP) and Sub Inspector's psychology section (schools of psychology, learning,
// intelligence, personality, development) fall under Part IV here; Secretariat Assistant's Kerala economy under
// economics.
export const REUSE_TOPIC = {
  education: "pedagogy",
  psychology: "pedagogy",
  "kerala-economy": "economics",
};
