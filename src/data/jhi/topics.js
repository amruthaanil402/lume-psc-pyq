// Junior Health Inspector Gr II topics, from Kerala PSC's detailed syllabus for Junior Health Inspector Gr II
// (Health Services): ten units of 10 marks each, total 100. The syllabus for the Medical Education / Panchayat
// posts (Cat. 133/2021, 86/2021) names the same subjects but gives no marks.

export const SYLLABUS_REF = "Kerala PSC syllabus, Junior Health Inspector Gr II (Health Services)";

export const topicGroups = [
  { id: "basics", label: "Units I–III · Basic Health Sciences" },
  { id: "public", label: "Units IV–VI · Public Health" },
  { id: "practice", label: "Units VII–X · Communication, Management & Care" },
];

// Questions reused from other banks, by their topic id there.
export const REUSE_TOPIC = {
  microbiology: "nutrition-microbiology",
  psychology: "behavioural",
  sociology: "behavioural",
};

export const topics = [
  { id: "anatomy", group: "basics", name: "Anatomy & Physiology", ml: "ശരീരശാസ്ത്രം", marks: 10 },
  { id: "nutrition-microbiology", group: "basics", name: "Nutrition, Hygiene, Pharmacology & Microbiology", ml: "പോഷണം, ശുചിത്വം, ഔഷധശാസ്ത്രം, സൂക്ഷ്മജീവിശാസ്ത്രം", marks: 10 },
  { id: "first-aid", group: "basics", name: "First Aid, Disaster & Disability Management", ml: "പ്രഥമശുശ്രൂഷ, ദുരന്ത നിവാരണം", marks: 10 },
  { id: "communicable", group: "public", name: "Communicable Diseases & National Health Programmes", ml: "സാംക്രമിക രോഗങ്ങൾ, ദേശീയ ആരോഗ്യ പരിപാടികൾ", marks: 10 },
  { id: "public-health", group: "public", name: "Public Health, Primary Health Care & Family Welfare", ml: "പൊതുജനാരോഗ്യം, പ്രാഥമികാരോഗ്യം, കുടുംബക്ഷേമം", marks: 10 },
  { id: "sanitation", group: "public", name: "Environmental Sanitation", ml: "പരിസര ശുചിത്വം", marks: 10 },
  { id: "communication", group: "practice", name: "Communication & Health Education", ml: "ആശയവിനിമയം, ആരോഗ്യ വിദ്യാഭ്യാസം", marks: 10 },
  { id: "management-law", group: "practice", name: "Management, Public Health Act & Local Government", ml: "മാനേജ്മെന്റ്, പൊതുജനാരോഗ്യ നിയമം, തദ്ദേശ ഭരണം", marks: 10 },
  { id: "behavioural", group: "practice", name: "Sociology, Psychology & Mental Health", ml: "സാമൂഹ്യശാസ്ത്രം, മനഃശാസ്ത്രം, മാനസികാരോഗ്യം", marks: 10 },
  { id: "ncd", group: "practice", name: "Non-Communicable Diseases, Biomedical Waste & Geriatric Care", ml: "ജീവിതശൈലീ രോഗങ്ങൾ, ജൈവമാലിന്യം, വയോജന പരിചരണം", marks: 10 },
];
