// High School Teacher (Malayalam) topics, from Kerala PSC's HSA-level syllabus for Malayalam
// (inline-files/hsa malayalam.pdf, listed under "HIGH SCHOOL ASSISTANT-SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject (topic ids match hsass/topics.js). Part B: I Malayalam poetry, II novel and
// short story, III prose (autobiography, biography, travel writing, scientific writing), IV criticism (Malayalam
// criticism, Western and Indian poetics), V linguistics, history of the language and grammar, VI media studies,
// VII performing and visual arts (Kathakali, Thullal, drama, cinema), VIII cultural studies and folklore.
// The badges show how many questions each topic had in the 2025 paper (096/2025), not official marks.
// Malayalam questions reused from other exams' language sections are not split by module, so they sit in a topic of
// their own.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Malayalam), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "literature", label: "Part B · Literature" },
  { id: "language", label: "Part B · Language, Media & Culture" },
  { id: "general", label: "General Malayalam (from other exams)" },
];

const n = (k) => `${k} Qs in 2025 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(6) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(10) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(4) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "poetry", group: "literature", name: "Malayalam Poetry", ml: "മലയാള കവിത", marksNote: n(9) },
  { id: "fiction", group: "literature", name: "Novel & Short Story", ml: "നോവലും ചെറുകഥയും", marksNote: n(9) },
  { id: "prose", group: "literature", name: "Prose: Autobiography, Biography, Travel & Science", ml: "ഗദ്യസാഹിത്യം", marksNote: n(9) },
  { id: "criticism", group: "literature", name: "Criticism & Poetics", ml: "നിരൂപണം, കാവ്യശാസ്ത്രം", marksNote: n(10) },
  { id: "linguistics", group: "language", name: "Linguistics, Language History & Grammar", ml: "ഭാഷാശാസ്ത്രം, ഭാഷാചരിത്രം, വ്യാകരണം", marksNote: n(12) },
  { id: "media", group: "language", name: "Media Studies", ml: "മാധ്യമപഠനം", marksNote: n(8) },
  { id: "performing-arts", group: "language", name: "Kathakali, Thullal, Drama & Cinema", ml: "ദൃശ്യകല", marksNote: n(9) },
  { id: "culture-folklore", group: "language", name: "Cultural Studies & Folklore", ml: "സംസ്കാരപഠനം, ഫോക്‌ലോർ", marksNote: n(8) },
  { id: "general-malayalam", group: "general", name: "General Malayalam", ml: "പൊതു മലയാളം", marksNote: "From other exams" },
];

// Reused questions from other banks are re-filed where their topic id differs: the Malayalam language sections go to
// general Malayalam; arts, sports and literature to general knowledge; the teacher banks' education and psychology
// sections to methodology of teaching.
export const REUSE_TOPIC = {
  malayalam: "general-malayalam",
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
