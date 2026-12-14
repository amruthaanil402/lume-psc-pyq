// High School Teacher (Sanskrit) topics, from Kerala PSC's HSA-level syllabus for Sanskrit
// (inline-files/hsa sanskrit.pdf, listed under "HIGH SCHOOL ASSISTANT-SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject (topic ids match hsass/topics.js). Part B follows the syllabus modules:
// I Jyotisa, II Nyaya, III Kavya and Nataka, IV Vrtta, Alankara, Poetics and Dramaturgy, V History of Sanskrit
// literature, VI Vedanta, VII Vyakarana (Samjna and Sandhi), VIII Vyakarana (Karaka and Samasa).
// The badges show how many questions each topic had in the 2022 paper (014/2022), not official marks.
// No other bank has a Sanskrit section, so nothing is reused into Part B.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Sanskrit), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "sastra", label: "Part B · Sastras & Vyakarana" },
  { id: "sahitya", label: "Part B · Sahitya" },
];

const n = (k) => `${k} Qs in 2022 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(5) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(10) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(5) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "vyakarana-sandhi", group: "sastra", name: "Vyakarana: Samjna & Sandhi", ml: "വ്യാകരണം: സംജ്ഞ, സന്ധി", marksNote: n(9) },
  { id: "vyakarana-samasa", group: "sastra", name: "Vyakarana: Karaka & Samasa", ml: "വ്യാകരണം: കാരകം, സമാസം", marksNote: n(9) },
  { id: "nyaya", group: "sastra", name: "Nyaya", ml: "ന്യായം", marksNote: n(10) },
  { id: "vedanta", group: "sastra", name: "Vedanta & Bhagavadgita", ml: "വേദാന്തം, ഭഗവദ്ഗീത", marksNote: n(11) },
  { id: "jyotisa", group: "sastra", name: "Jyotisa", ml: "ജ്യോതിഷം", marksNote: n(4) },
  { id: "kavya-nataka", group: "sahitya", name: "Kavya & Nataka (Kumarasambhava, Sakuntala, Balaramayana)", ml: "കാവ്യം, നാടകം", marksNote: n(8) },
  { id: "poetics", group: "sahitya", name: "Vrtta, Alankara, Poetics & Dramaturgy", ml: "വൃത്തം, അലങ്കാരം, കാവ്യശാസ്ത്രം", marksNote: n(19) },
  { id: "literature-history", group: "sahitya", name: "History of Sanskrit Literature", ml: "സംസ്കൃത സാഹിത്യചരിത്രം", marksNote: n(10) },
];

// Reused questions from other banks are re-filed where their topic id differs: arts, sports and literature go to
// general knowledge; the teacher banks' education and psychology sections to methodology of teaching.
export const REUSE_TOPIC = {
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
