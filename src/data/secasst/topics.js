// Secretariat Assistant topics, from Kerala PSC's detailed syllabus for the Secretariat / KPSC Assistant
// Main Examination (Paper I: 2025-01/syllabus.pdf; Paper II: 2025-01/sec_asst_paper_ii___new.pdf),
// two papers of 100 marks each.
// Paper I: History 7, Geography 7, Economics 7, Life Science & Public Health 7, Physics 7, Chemistry 7,
// Arts/Literature/Culture 8, Sports 3, Basics of Computer 6, Simple Arithmetic, Mental Ability & Reasoning 15,
// English 13, Malayalam 13.
// Paper II: Principles of Administration 10, Principles of Management 10, Constitution (Modules 3–4) 20,
// Kerala's Economy 15, Kerala Model of Development 15, Environment & Climate 10, Disaster Management 10,
// e-Governance 10.
// The syllabus has no current-affairs section, so there is no Current Affairs topic.
// Topic ids follow the LDC ids where the section is the same (see REUSE_TOPIC below for reused questions).

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Secretariat / KPSC Assistant Main Examination, Papers I & II";

export const topicGroups = [
  { id: "paper1", label: "Paper I · General Knowledge, Aptitude & Languages" },
  { id: "paper2", label: "Paper II · Administration, Constitution, Kerala & Governance" },
];

export const topics = [
  { id: "history", group: "paper1", name: "History", ml: "ചരിത്രം", marks: 7 },
  { id: "geography", group: "paper1", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marks: 7 },
  { id: "economics", group: "paper1", name: "Economics", ml: "ധനതത്വശാസ്ത്രം", marks: 7 },
  { id: "biology-health", group: "paper1", name: "Life Science & Public Health", ml: "ജീവശാസ്ത്രവും പൊതുജനാരോഗ്യവും", marks: 7 },
  { id: "physics", group: "paper1", name: "Physics", ml: "ഭൗതികശാസ്ത്രം", marks: 7 },
  { id: "chemistry", group: "paper1", name: "Chemistry", ml: "രസതന്ത്രം", marks: 7 },
  { id: "arts-culture", group: "paper1", name: "Arts, Literature & Culture", ml: "കല, സാഹിത്യം, സംസ്കാരം", marks: 8 },
  { id: "sports", group: "paper1", name: "Sports", ml: "കായികം", marks: 3 },
  { id: "computer", group: "paper1", name: "Basics of Computer", ml: "കമ്പ്യൂട്ടർ: അടിസ്ഥാന വിവരങ്ങൾ", marks: 6 },
  { id: "maths-reasoning", group: "paper1", name: "Simple Arithmetic, Mental Ability & Reasoning", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marks: 15 },
  { id: "english", group: "paper1", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marks: 13 },
  { id: "malayalam", group: "paper1", name: "Malayalam", ml: "മലയാളം", marks: 13 },
  { id: "administration", group: "paper2", name: "Principles of Administration", ml: "ഭരണതത്വങ്ങൾ", marks: 10 },
  { id: "management", group: "paper2", name: "Principles of Management", ml: "മാനേജ്മെന്റ് തത്വങ്ങൾ", marks: 10 },
  { id: "constitution", group: "paper2", name: "Constitution & Centre–State Relations", ml: "ഭരണഘടനയും കേന്ദ്ര-സംസ്ഥാന ബന്ധങ്ങളും", marks: 20 },
  { id: "kerala-economy", group: "paper2", name: "Kerala's Economy", ml: "കേരള സമ്പദ്‌വ്യവസ്ഥ", marks: 15 },
  { id: "kerala-model", group: "paper2", name: "Kerala Model of Development", ml: "കേരള വികസന മാതൃക", marks: 15 },
  { id: "environment", group: "paper2", name: "Environment & Climate", ml: "പരിസ്ഥിതിയും കാലാവസ്ഥയും", marks: 10 },
  { id: "disaster-management", group: "paper2", name: "Disaster Management", ml: "ദുരന്തനിവാരണം", marks: 10 },
  { id: "e-governance", group: "paper2", name: "e-Governance & IT Act", ml: "ഇ-ഗവേണൻസ്", marks: 10 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));

// Topic of a question reused from another bank → Secretariat Assistant topic id.
// Ids not listed here are used as they are if this syllabus has them; others are dropped (current affairs,
// Kerala governance, Important Acts, civics, the mixed 12th / degree science topics, police and excise law,
// fire service, first aid, typewriting, rural development).
export const REUSE_TOPIC = {
  "it-act": "e-governance", // Paper II Module 9 lists the IT Act 2000
  "ms-word": "computer",
  "ms-excel": "computer",
  powerpoint: "computer",
  wildlife: "environment", // BFO: Module 7 lists sanctuaries, national parks and biosphere reserves
  "forest-conservation": "environment", // BFO: forest and wildlife laws (environmental laws in India)
};
