// High School Teacher (Natural Science) topics, from Kerala PSC's HSA-level syllabus for Natural Science
// (inline-files/hsa natural_science.pdf, listed under "HSA LEVEL SYLLABUS"). It names the modules but gives no marks.
// Part A is the same for every HSA subject: I Renaissance and freedom movement, II General knowledge and current
// affairs, III Methodology of teaching the subject (topic ids match hsass/topics.js). Part B: I Animal diversity;
// II Physiology, biochemistry and developmental biology; III Cell and molecular biology, genetics, biotechnology,
// bioinformatics, immunology and microbiology; IV Ecology, ethology, evolution and zoogeography; V Microbiology,
// mycology, lichenology, plant pathology, bryology, pteridology, gymnosperms, palaeobotany; VI Morphology,
// systematics, economic botany, anatomy, embryology, crop improvement; VII Plant physiology, metabolism, cell
// biology, genetics, evolution; VIII Environmental biology, tissue culture and biotechnology. Cell biology, genetics
// and biotechnology from Modules III, VII and VIII share one topic; so do ecology and evolution from IV, VII and VIII.
// The badges show how many questions each topic had in the 2022 paper (024/2022), not official marks.

export const SYLLABUS_REF = "Kerala PSC syllabus, High School Assistant (Natural Science), HSA level";

export const topicGroups = [
  { id: "part-a", label: "Part A · Renaissance, GK & Teaching" },
  { id: "ca", label: "Current Affairs" },
  { id: "zoology", label: "Part B · Zoology" },
  { id: "botany", label: "Part B · Botany" },
  { id: "common", label: "Part B · Cell Biology, Genetics & Ecology" },
];

const n = (k) => `${k} Qs in 2022 exam`;
export const topics = [
  { id: "renaissance", group: "part-a", name: "Renaissance & Freedom Movement", ml: "നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും", marksNote: n(5) },
  { id: "general-knowledge", group: "part-a", name: "General Knowledge", ml: "പൊതുവിജ്ഞാനം", marksNote: n(10) },
  { id: "pedagogy", group: "part-a", name: "Methodology of Teaching", ml: "ബോധനരീതിശാസ്ത്രം", marksNote: n(5) },
  { id: "current-affairs", group: "ca", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "animal-diversity", group: "zoology", name: "Animal Diversity", ml: "ജന്തുവൈവിധ്യം", marksNote: n(4) },
  { id: "animal-physiology", group: "zoology", name: "Physiology, Biochemistry & Development", ml: "ശരീരശാസ്ത്രം, ജൈവരസതന്ത്രം, വികാസം", marksNote: n(11) },
  { id: "plant-diversity", group: "botany", name: "Microbes, Fungi & Plant Diversity", ml: "സൂക്ഷ്മജീവികൾ, കുമിളുകൾ, സസ്യവൈവിധ്യം", marksNote: n(14) },
  { id: "plant-morphology", group: "botany", name: "Plant Morphology, Systematics & Crop Improvement", ml: "സസ്യരൂപവിജ്ഞാനം, വർഗ്ഗീകരണം, വിളമെച്ചപ്പെടുത്തൽ", marksNote: n(13) },
  { id: "plant-physiology", group: "botany", name: "Plant Physiology & Metabolism", ml: "സസ്യശരീരശാസ്ത്രം", marksNote: n(4) },
  { id: "cell-genetics", group: "common", name: "Cell Biology, Genetics, Biotechnology & Immunology", ml: "കോശജീവശാസ്ത്രം, ജനിതകശാസ്ത്രം, ജൈവസാങ്കേതികവിദ്യ", marksNote: n(28) },
  { id: "ecology-evolution", group: "common", name: "Ecology, Evolution & Conservation", ml: "പരിസ്ഥിതിശാസ്ത്രം, പരിണാമം, സംരക്ഷണം", marksNote: n(4) },
];

// Reused questions from other banks are re-filed where their topic id differs: the general Biology & Public Health
// sections (human body, nutrition, vitamins, diseases) go to physiology; forestry, wildlife and environment sections
// to ecology and conservation; arts, sports and literature to general knowledge; the teacher banks' education and
// psychology sections to methodology of teaching.
export const REUSE_TOPIC = {
  "biology-health": "animal-physiology",
  biology: "animal-physiology",
  wildlife: "ecology-evolution",
  "forest-conservation": "ecology-evolution",
  forest: "ecology-evolution",
  environment: "ecology-evolution",
  "arts-culture": "general-knowledge",
  sports: "general-knowledge",
  education: "pedagogy",
  psychology: "pedagogy",
};
