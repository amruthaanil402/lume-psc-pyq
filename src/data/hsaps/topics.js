// High School Teacher (Physical Science) topics, from Kerala PSC's HSA-level syllabus for Physical Science
// (inline-files/hsa physical_science.pdf, listed under "HSA LEVEL SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject (topic ids match hsass/topics.js). Part B, Physics: I Mechanics,
// oscillations, waves, relativity, elasticity; II Electricity, magnetism, semiconductors; III Optics, heat and
// thermodynamics, statistical distributions; IV Atomic and nuclear physics, crystals, superconductivity, wave
// mechanics. Chemistry: V Quantum chemistry, spectroscopy, symmetry, solid state, solutions, analytical chemistry,
// chromatography, industrial materials, pollution; VI Atomic structure, bonding, periodicity, metallurgy,
// coordination and organometallic compounds, nuclear chemistry; VII Thermodynamics, equilibrium, kinetics,
// photochemistry, adsorption, colloids, phase rule, electrochemistry; VIII Organic chemistry.
// The badges show how many questions each topic had in the 2025 paper (099/2025), not official marks.
// Physics and chemistry questions reused from other exams' general-science sections are school level and not split
// by module, so they sit in two topics of their own.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Physical Science), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "physics", label: "Part B · Physics" },
  { id: "chemistry", label: "Part B · Chemistry" },
  { id: "general", label: "General Science (from other exams)" },
];

const n = (k) => `${k} Qs in 2025 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(10) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(5) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(5) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "mechanics", group: "physics", name: "Mechanics, Oscillations, Waves & Relativity", ml: "ബലതന്ത്രം, ദോലനം, തരംഗങ്ങൾ", marksNote: n(10) },
  { id: "electricity-electronics", group: "physics", name: "Electricity, Magnetism & Electronics", ml: "വൈദ്യുതി, കാന്തികത, ഇലക്ട്രോണിക്സ്", marksNote: n(10) },
  { id: "optics-thermal", group: "physics", name: "Optics, Heat & Thermodynamics", ml: "പ്രകാശം, താപം, താപഗതികം", marksNote: n(11) },
  { id: "modern-physics", group: "physics", name: "Atomic, Nuclear & Solid State Physics, Quantum Mechanics", ml: "ആധുനിക ഭൗതികം", marksNote: n(9) },
  { id: "chem-general-analytical", group: "chemistry", name: "Spectroscopy, Solutions, Analytical & Environmental Chemistry", ml: "സ്പെക്ട്രോസ്കോപ്പി, ലായനികൾ, വിശ്ലേഷണ രസതന്ത്രം", marksNote: n(10) },
  { id: "inorganic", group: "chemistry", name: "Inorganic Chemistry", ml: "അകാർബണിക രസതന്ത്രം", marksNote: n(10) },
  { id: "physical-chemistry", group: "chemistry", name: "Physical Chemistry", ml: "ഭൗതിക രസതന്ത്രം", marksNote: n(10) },
  { id: "organic", group: "chemistry", name: "Organic Chemistry", ml: "കാർബണിക രസതന്ത്രം", marksNote: n(10) },
  { id: "general-physics", group: "general", name: "General Physics", ml: "പൊതു ഭൗതികശാസ്ത്രം", marksNote: "From other exams" },
  { id: "general-chemistry", group: "general", name: "General Chemistry", ml: "പൊതു രസതന്ത്രം", marksNote: "From other exams" },
];

// Reused questions from other banks are re-filed where their topic id differs: the general-science physics and
// chemistry sections go to the two general topics; arts, sports and literature to general knowledge; the teacher
// banks' education and psychology sections to methodology of teaching.
export const REUSE_TOPIC = {
  physics: "general-physics",
  chemistry: "general-chemistry",
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
