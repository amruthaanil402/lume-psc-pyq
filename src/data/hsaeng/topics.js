// High School Teacher (English) topics, from Kerala PSC's HSA-level syllabus for English
// (inline-files/hsa english1.pdf, listed under "HSA LEVEL SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject (topic ids match hsass/topics.js). Part B: 1 Poetry, 2 Drama,
// 3 Prose and Fiction, 4 Literary Criticism / Terms, 5 Linguistics, Phonetics and History of Language,
// 6 Modern English Usage, 7 Basic Grammar, 8 Teaching of English.
// The badges show how many questions each topic had in the 2025 paper (106/2025), not official marks.
// General English questions reused from other exams' language sections mix grammar, usage and vocabulary and are
// not split by module, so they sit in a topic of their own.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (English), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "literature", label: "Part B · Literature" },
  { id: "language", label: "Part B · Language & Teaching" },
  { id: "general", label: "General English (from other exams)" },
];

const n = (k) => `${k} Qs in 2025 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(11) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(2) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(5) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: n(2) },
  { id: "poetry", group: "literature", name: "Poetry", ml: "കവിത", marksNote: n(10) },
  { id: "drama", group: "literature", name: "Drama", ml: "നാടകം", marksNote: n(10) },
  { id: "prose-fiction", group: "literature", name: "Prose & Fiction", ml: "ഗദ്യവും നോവലും", marksNote: n(10) },
  { id: "criticism", group: "literature", name: "Literary Criticism & Terms", ml: "സാഹിത്യവിമർശനം", marksNote: n(10) },
  { id: "linguistics", group: "language", name: "Linguistics, Phonetics & History of English", ml: "ഭാഷാശാസ്ത്രം, സ്വനവിജ്ഞാനം", marksNote: n(10) },
  { id: "usage", group: "language", name: "Modern English Usage", ml: "ആധുനിക ഇംഗ്ലീഷ് പ്രയോഗം", marksNote: n(9) },
  { id: "grammar", group: "language", name: "Basic Grammar", ml: "വ്യാകരണം", marksNote: n(11) },
  { id: "english-teaching", group: "language", name: "Teaching of English", ml: "ഇംഗ്ലീഷ് ബോധനം", marksNote: n(10) },
  { id: "general-english", group: "general", name: "General English", ml: "പൊതു ഇംഗ്ലീഷ്", marksNote: "From other exams" },
];

// Reused questions from other banks are re-filed where their topic id differs: the English language sections go to
// general English; arts, sports and literature to general knowledge; the teacher banks' education and psychology
// sections to methodology of teaching.
export const REUSE_TOPIC = {
  english: "general-english",
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
