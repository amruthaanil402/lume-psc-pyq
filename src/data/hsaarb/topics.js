// High School Teacher (Arabic) topics, from Kerala PSC's HSA-level syllabus for Arabic
// (inline-files/hsa arabic.pdf, listed under "HIGH SCHOOL ASSISTANT-SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject (topic ids match hsass/topics.js). Part B's module titles are set in a
// legacy Arabic font that does not extract, so the topics follow the module order as the 2024 paper (033/2024) uses
// it: I grammar and morphology, II rhetoric, prosody and criticism, III history of Arabic literature, IV Arabic
// literature in India and Kerala, V methods of teaching Arabic (with the curriculum and evaluation questions),
// VI translation, VII–VIII reading comprehension and appreciation.
// The badges show how many questions each topic had in the 2024 paper, not official marks.
// No other bank has an Arabic section, so nothing is reused into Part B.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Arabic), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "language", label: "Part B · Language & Literature" },
  { id: "teaching", label: "Part B · Teaching, Translation & Comprehension" },
];

const n = (k) => `${k} Qs in 2024 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(11) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(4) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(5) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "grammar", group: "language", name: "Grammar & Morphology (Nahw, Sarf)", ml: "വ്യാകരണം", marksNote: n(14) },
  { id: "rhetoric", group: "language", name: "Rhetoric, Prosody & Criticism", ml: "അലങ്കാരം, ഛന്ദസ്സ്, നിരൂപണം", marksNote: n(10) },
  { id: "literature-history", group: "language", name: "History of Arabic Literature", ml: "അറബി സാഹിത്യചരിത്രം", marksNote: n(11) },
  { id: "indian-arabic", group: "language", name: "Arabic Literature in India & Kerala", ml: "ഇന്ത്യയിലെയും കേരളത്തിലെയും അറബി സാഹിത്യം", marksNote: n(10) },
  { id: "arabic-teaching", group: "teaching", name: "Teaching Arabic: Methods, Curriculum & Evaluation", ml: "അറബി ബോധനം", marksNote: n(15) },
  { id: "translation", group: "teaching", name: "Translation", ml: "വിവർത്തനം", marksNote: n(10) },
  { id: "comprehension", group: "teaching", name: "Comprehension & Appreciation", ml: "വായനയും ആസ്വാദനവും", marksNote: n(10) },
];

// Reused questions from other banks are re-filed where their topic id differs: arts, sports and literature go to
// general knowledge; the teacher banks' education and psychology sections to methodology of teaching.
export const REUSE_TOPIC = {
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
