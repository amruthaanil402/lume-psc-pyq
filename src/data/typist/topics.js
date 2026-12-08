// LD Typist topics, from Kerala PSC's detailed syllabus for L D Typist / Computer Assistant / Stenographer /
// Instructor (Stenography) (Cat. 176/2024 etc.), total 100 marks. The syllabus gives marks per part only:
// GK & current affairs 10, computer word processing 40, typewriting 10, regional language 20, English 20.
// Parts I and II are split into practice topics that share the part's marks (marksNote). Part I uses the
// LDC topic ids; Computer Basics is the LDC "computer" id.

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, L D Typist / Computer Assistant / Stenographer (Cat. 176/2024 etc.)";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge & Current Affairs (10 marks)" },
  { id: "computer", label: "Part II · Computer Word Processing (40 marks)" },
  { id: "typewriting", label: "Part III · Typewriting" },
  { id: "malayalam", label: "Part IV · Regional Language" },
  { id: "english", label: "Part V · General English" },
];

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marksNote: "Part of 10 marks" },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marksNote: "Part of 10 marks" },
  { id: "economics", group: "gk", name: "Economy & Planning", ml: "സമ്പദ്‌വ്യവസ്ഥയും ആസൂത്രണവും", marksNote: "Part of 10 marks" },
  { id: "current-affairs", group: "gk", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Part of 10 marks" },
  { id: "computer", group: "computer", name: "Computer Basics", ml: "കമ്പ്യൂട്ടർ: അടിസ്ഥാന വിവരങ്ങൾ", marksNote: "Part of 40 marks" },
  { id: "ms-word", group: "computer", name: "MS Word", ml: "എം.എസ്. വേഡ്", marksNote: "Part of 40 marks" },
  { id: "ms-excel", group: "computer", name: "MS Excel", ml: "എം.എസ്. എക്സൽ", marksNote: "Part of 40 marks" },
  { id: "powerpoint", group: "computer", name: "PowerPoint", ml: "പവർപോയിന്റ്", marksNote: "Part of 40 marks" },
  { id: "typewriting", group: "typewriting", name: "Typewriting", ml: "ടൈപ്പ്റൈറ്റിംഗ്", marks: 10 },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marks: 20 },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 20 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
