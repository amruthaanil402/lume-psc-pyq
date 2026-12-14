// Pharmacist Grade II topics, from Kerala PSC's detailed syllabus for Pharmacist Grade II in Health Services
// (Cat. 568/2021, 227/2022, 228/2022; inline-files/15.  Pharmacist - Health services.pdf): ten sections of 10 marks,
// total 100. The syllabus adds that questions may also come from other topics of the qualification (D.Pharm);
// those (biochemistry, health education, pharmaceutical calculations …) are in "other-dpharm".

export const SYLLABUS_REF = "Kerala PSC syllabus, Pharmacist Grade II (Health Services)";

export const topicGroups = [
  { id: "pharmaceutics", label: "Pharmaceutics, Chemistry & Pharmacognosy" },
  { id: "drugs", label: "Pharmacology & Pharmacy Law" },
  { id: "practice", label: "Management, Hospital & Clinical Pharmacy" },
];

export const topics = [
  { id: "pharmaceutics-1", group: "pharmaceutics", name: "Pharmaceutics I: Sterilization, Tablets & Capsules", ml: "ഫാർമസ്യൂട്ടിക്സ് I", marks: 10 },
  { id: "pharmaceutics-2", group: "pharmaceutics", name: "Pharmaceutics II: Liquids, Parenterals & Cosmetics", ml: "ഫാർമസ്യൂട്ടിക്സ് II", marks: 10 },
  { id: "pharm-chemistry-1", group: "pharmaceutics", name: "Pharmaceutical Chemistry I (Inorganic)", ml: "ഫാർമസ്യൂട്ടിക്കൽ കെമിസ്ട്രി I", marks: 10 },
  { id: "pharm-chemistry-2", group: "pharmaceutics", name: "Pharmaceutical Chemistry II (Organic)", ml: "ഫാർമസ്യൂട്ടിക്കൽ കെമിസ്ട്രി II", marks: 10 },
  { id: "pharmacognosy", group: "pharmaceutics", name: "Pharmacognosy", ml: "ഫാർമക്കോഗ്നസി", marks: 10 },
  { id: "pharmacology", group: "drugs", name: "Pharmacology & Toxicology", ml: "ഫാർമക്കോളജി, ടോക്സിക്കോളജി", marks: 10 },
  { id: "jurisprudence", group: "drugs", name: "Pharmaceutical Jurisprudence", ml: "ഫാർമസി നിയമങ്ങൾ", marks: 10 },
  { id: "store-management", group: "practice", name: "Drug Store & Business Management", ml: "ഡ്രഗ് സ്റ്റോർ, ബിസിനസ് മാനേജ്മെന്റ്", marks: 10 },
  { id: "hospital-pharmacy", group: "practice", name: "Hospital Pharmacy", ml: "ഹോസ്പിറ്റൽ ഫാർമസി", marks: 10 },
  { id: "clinical-pharmacy", group: "practice", name: "Clinical Pharmacy", ml: "ക്ലിനിക്കൽ ഫാർമസി", marks: 10 },
  { id: "other-dpharm", group: "practice", name: "Other D.Pharm Topics", ml: "മറ്റ് ഡി.ഫാം വിഷയങ്ങൾ", marksNote: "Outside the listed sections" },
];
