// Kerala Administrative Service (KAS) topics, from Kerala PSC's syllabus for the KAS Officer (Junior Time Scale)
// Trainee preliminary examination (inline-files/Syllabus_KAS_Preliminary.pdf). Two papers of 100 questions; the syllabus
// gives no marks per section, so badges show how many questions each topic had in the 2025 papers (064/2025, 065/2025).
// Paper I · General Studies I: (A) History of India and Kerala, (B) History of the World, (C) Cultural Heritage of
// Kerala, (D) Indian Constitution, Public Administration, Political System, Governance, Social Justice and International
// Relations (split here into the Constitution and Governance), (E) Reasoning, Mental Ability & Simple Arithmetic,
// (F) Geography.
// Paper II · General Studies II: (A) Economy and Planning (split into the Indian economy and the Kerala economy),
// (B) Science and Technology (split into S&T and energy & environment), (C) Current Events, (D) English,
// (E) Malayalam (Kannada and Tamil candidates take their own language instead).

export const SYLLABUS_REF = "Kerala PSC syllabus, KAS Officer (Junior Time Scale) Trainee Preliminary Examination, Papers I and II";

export const topicGroups = [
  { id: "paper1", label: "Paper I · General Studies I" },
  { id: "paper2", label: "Paper II · General Studies II" },
];

const q25 = (n) => `${n} Qs in 2025 papers`;

export const topics = [
  { id: "history", group: "paper1", name: "History of India & Kerala", ml: "ഇന്ത്യാ ചരിത്രവും കേരള ചരിത്രവും", marksNote: q25(16) },
  { id: "world-history", group: "paper1", name: "World History", ml: "ലോക ചരിത്രം", marksNote: q25(9) },
  { id: "kerala-culture", group: "paper1", name: "Cultural Heritage of Kerala", ml: "കേരളത്തിന്റെ സാംസ്കാരിക പൈതൃകം", marksNote: q25(10) },
  { id: "constitution", group: "paper1", name: "Indian Constitution & Political System", ml: "ഇന്ത്യൻ ഭരണഘടനയും രാഷ്ട്രീയ സംവിധാനവും", marksNote: q25(18) },
  { id: "governance", group: "paper1", name: "Public Administration, Governance & International Relations", ml: "പൊതുഭരണം, ഭരണനിർവഹണം, അന്താരാഷ്ട്ര ബന്ധങ്ങൾ", marksNote: q25(12) },
  { id: "maths-reasoning", group: "paper1", name: "Reasoning, Mental Ability & Simple Arithmetic", ml: "യുക്തിചിന്ത, മാനസികശേഷി, ലഘുഗണിതം", marksNote: q25(11) },
  { id: "geography", group: "paper1", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marksNote: q25(14) },
  { id: "economics", group: "paper2", name: "Indian Economy & Planning", ml: "ഇന്ത്യൻ സമ്പദ്‌വ്യവസ്ഥയും ആസൂത്രണവും", marksNote: q25(12) },
  { id: "kerala-economy", group: "paper2", name: "Kerala Economy & the Kerala Model", ml: "കേരള സമ്പദ്‌വ്യവസ്ഥയും കേരള മാതൃകയും", marksNote: q25(9) },
  { id: "science-tech", group: "paper2", name: "Science & Technology, ICT, Space & Defence", ml: "ശാസ്ത്ര സാങ്കേതികവിദ്യ", marksNote: q25(12) },
  { id: "environment", group: "paper2", name: "Energy & Environment", ml: "ഊർജവും പരിസ്ഥിതിയും", marksNote: q25(6) },
  { id: "current-affairs", group: "paper2", name: "Current Events", ml: "ആനുകാലിക സംഭവങ്ങൾ", marksNote: "From other exams, fact-checked" },
  { id: "english", group: "paper2", name: "English", ml: "ഇംഗ്ലീഷ്", marksNote: q25(20) },
  { id: "malayalam", group: "paper2", name: "Malayalam", ml: "മലയാളം", marksNote: q25(29) },
];

// Reused questions from other banks are re-filed where their topic id differs. Arts / literature / sports questions
// are not reused: they are not limited to Kerala's cultural heritage.
export const REUSE_TOPIC = {
  renaissance: "history",
  "indian-kerala-history": "history",
  "political-science": "constitution",
  "kerala-governance": "governance",
  civics: "governance",
  administration: "governance",
  "rural-development": "governance",
  "e-governance": "governance",
  rti: "governance",
  "important-acts": "governance",
  "kerala-model": "kerala-economy",
  "disaster-management": "environment",
  wildlife: "environment",
  "forest-conservation": "environment",
  computer: "science-tech",
  "it-act": "science-tech",
  cyber: "science-tech",
  maths: "maths-reasoning",
  arithmetic: "maths-reasoning",
};
