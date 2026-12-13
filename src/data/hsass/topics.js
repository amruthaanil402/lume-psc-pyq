// High School Teacher (Social Science) topics, from Kerala PSC's HSA-level syllabus for Social Science
// (inline-files/hsa social_science.pdf, listed under "HSA LEVEL SYLLABUS"). It names the modules but gives no marks:
// Part A: I Renaissance and freedom movement, II General knowledge and current affairs, III Methodology of teaching
// the subject; Part B: I World history, II Indian and Kerala history, III–IV Economics (theory, banking, Indian and
// Kerala economy, development, public finance), V–VI Political Science (concepts, Indian political system, human
// rights, international politics, public administration, political thinkers), VII–VIII Physical, human and regional
// geography. The badges show how many questions each topic had in the 2022 paper (020/2022), not official marks.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Social Science), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "part-b", label: "Part B · Social Science" },
];

const n = (k) => `${k} Qs in 2022 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(5) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(4) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(6) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "world-history", group: "part-b", name: "World History", ml: "ലോകചരിത്രം", marksNote: n(10) },
  { id: "indian-kerala-history", group: "part-b", name: "Indian & Kerala History", ml: "ഇന്ത്യാചരിത്രവും കേരളചരിത്രവും", marksNote: n(10) },
  { id: "economics", group: "part-b", name: "Economics", ml: "സാമ്പത്തികശാസ്ത്രം", marksNote: n(20) },
  { id: "political-science", group: "part-b", name: "Political Science", ml: "രാഷ്ട്രതന്ത്രശാസ്ത്രം", marksNote: n(25) },
  { id: "geography", group: "part-b", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marksNote: n(20) },
];

// Reused questions from other banks are re-filed where their topic id differs: their history sections (mostly
// Indian and Kerala history and the Kerala renaissance) go to Indian & Kerala history; constitution and civics to
// political science; arts, sports and literature to general knowledge; the teacher banks' education and
// psychology sections to methodology of teaching; Kerala economy to economics.
export const REUSE_TOPIC = {
  history: "indian-kerala-history",
  constitution: "political-science",
  civics: "political-science",
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
  "kerala-economy": "economics",
};
