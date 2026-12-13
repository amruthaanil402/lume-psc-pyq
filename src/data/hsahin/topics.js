// High School Teacher (Hindi) topics, from Kerala PSC's HSA-level syllabus for Hindi
// (inline-files/hsa hindi1.pdf, listed under "HIGH SCHOOL ASSISTANT-SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject (topic ids match hsass/topics.js). Part B: I history of Hindi literature
// (Adikal, Bhakti and Riti periods), II the renaissance period (Bharatendu and Dwivedi eras: Bharatendu, Mahavir Prasad
// Dwivedi, Maithili Sharan Gupt, Jaishankar Prasad, Premchand), III modern and contemporary trends up to 2000 and Hindi
// literature in Kerala, IV history of the Hindi language, V grammar and linguistics, VI literary thought (kavya
// sampradayas, alankar, chhand), VII functional Hindi and journalism, VIII methodology of teaching Hindi.
// The badges show how many questions each topic had in the 2025 paper (100/2025), not official marks. Neither paper
// has a Module VIII block, so its teaching questions are filed under Part A's methodology of teaching.
// No other bank has a Hindi section, so nothing is reused into Part B.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Hindi), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "literature", label: "Part B · Hindi Literature" },
  { id: "language", label: "Part B · Language, Poetics & Functional Hindi" },
];

const n = (k) => `${k} Qs in 2025 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(5) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(9) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(5) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "early-medieval", group: "literature", name: "Adikal, Bhakti & Riti Periods", ml: "ഹിന്ദി സാഹിത്യചരിത്രം: ആദികാലം, ഭക്തികാലം, രീതികാലം", marksNote: n(12) },
  { id: "renaissance-lit", group: "literature", name: "Bharatendu & Dwivedi Periods", ml: "നവോത്ഥാനകാലം: ഭാരതേന്ദു, ദ്വിവേദി യുഗം", marksNote: n(12) },
  { id: "modern-lit", group: "literature", name: "Modern Trends & Hindi in Kerala", ml: "ആധുനിക സാഹിത്യം, കേരളത്തിലെ ഹിന്ദി സാഹിത്യം", marksNote: n(12) },
  { id: "language-history", group: "language", name: "History of the Hindi Language", ml: "ഹിന്ദി ഭാഷാചരിത്രം", marksNote: n(12) },
  { id: "grammar", group: "language", name: "Grammar & Linguistics", ml: "വ്യാകരണം, ഭാഷാശാസ്ത്രം", marksNote: n(12) },
  { id: "poetics", group: "language", name: "Poetics: Ras, Alankar & Chhand", ml: "കാവ്യശാസ്ത്രം: രസം, അലങ്കാരം, ഛന്ദസ്സ്", marksNote: n(10) },
  { id: "functional-hindi", group: "language", name: "Functional Hindi & Journalism", ml: "പ്രയോജനമൂലക ഹിന്ദി, പത്രപ്രവർത്തനം", marksNote: n(8) },
];

// Reused questions from other banks are re-filed where their topic id differs: arts, sports and literature go to
// general knowledge; the teacher banks' education and psychology sections to methodology of teaching.
export const REUSE_TOPIC = {
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
