// High School Teacher (Mathematics) topics, from Kerala PSC's HSA-level syllabus for Mathematics
// (inline-files/hsa mathematics.pdf, listed under "HSA LEVEL SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject (topic ids match hsass/topics.js). Part B: I Sets, relations, functions,
// theory of equations, induction, permutations and combinations, trigonometry, geometry and solids; II Number theory
// and matrices; III Differential and integral calculus, conic sections; IV Real analysis, sequences and series,
// complex numbers; V Vectors and differential equations; VI Descriptive statistics and probability; VII Random
// variables, distributions, correlation and regression; VIII Sampling, estimation and testing of hypotheses.
// The badges show how many questions each topic had in the 2025 paper (101/2025), not official marks.
// Arithmetic and mental-ability questions reused from other exams are school level, so they sit in a topic of their own.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Mathematics), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "pure", label: "Part B · Algebra, Calculus & Analysis" },
  { id: "stats", label: "Part B · Statistics & Probability" },
  { id: "general", label: "General Maths (from other exams)" },
];

const n = (k) => `${k} Qs in 2025 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(8) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(4) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(5) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: n(3) },
  { id: "sets-functions", group: "pure", name: "Sets, Functions, Equations, Combinatorics & Geometry", ml: "ഗണങ്ങൾ, ഏകദങ്ങൾ, സമവാക്യങ്ങൾ, ജ്യാമിതി", marksNote: n(10) },
  { id: "numbers-matrices", group: "pure", name: "Number Theory & Matrices", ml: "സംഖ്യാസിദ്ധാന്തം, മാട്രിക്സുകൾ", marksNote: n(10) },
  { id: "calculus", group: "pure", name: "Calculus & Conic Sections", ml: "കലനം, കോണികങ്ങൾ", marksNote: n(11) },
  { id: "analysis", group: "pure", name: "Real Analysis, Series & Complex Numbers", ml: "റിയൽ അനാലിസിസ്, ശ്രേണികൾ, സമ്മിശ്രസംഖ്യകൾ", marksNote: n(10) },
  { id: "vectors-de", group: "pure", name: "Vectors & Differential Equations", ml: "സദിശങ്ങൾ, അവകലന സമവാക്യങ്ങൾ", marksNote: n(9) },
  { id: "statistics-probability", group: "stats", name: "Descriptive Statistics & Probability", ml: "സ്ഥിതിവിവരശാസ്ത്രം, സംഭാവ്യത", marksNote: n(13) },
  { id: "distributions", group: "stats", name: "Random Variables, Distributions, Correlation & Regression", ml: "റാൻഡം വേരിയബിളുകൾ, വിതരണങ്ങൾ", marksNote: n(10) },
  { id: "inference", group: "stats", name: "Sampling, Estimation & Testing of Hypotheses", ml: "സാമ്പിളിങ്, എസ്റ്റിമേഷൻ, പരികല്പനാ പരിശോധന", marksNote: n(7) },
  { id: "general-maths", group: "general", name: "Arithmetic & Mental Ability", ml: "ഗണിതവും മാനസികശേഷിയും", marksNote: "From other exams" },
];

// Reused questions from other banks are re-filed where their topic id differs: the arithmetic and mental-ability
// sections go to general maths; arts, sports and literature to general knowledge; the teacher banks' education and
// psychology sections to methodology of teaching.
export const REUSE_TOPIC = {
  maths: "general-maths",
  "maths-reasoning": "general-maths",
  arithmetic: "general-maths",
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
