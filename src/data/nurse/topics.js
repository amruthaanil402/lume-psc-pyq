// Staff Nurse Grade II topics, from Kerala PSC's detailed syllabus for Staff Nurse Gr II / Nurse Gr II in Health
// Services, Homoeopathy and Medical Education (Cat. 202/2024, 332/2024, 469/2024, 523/2024;
// inline-files/Staff Nurse Gr.II__0.pdf). The test is "questions based on GNM", English medium, 100 marks in ten
// modules of 10 marks each. The 2023 syllabus (Cat. 273/2023 etc., inline-files/Staff Nurse Gr-II.pdf) has the
// same modules.
// Module I (Anatomy & Physiology, Microbiology) and Module II (Psychology, Sociology) are split into two practice
// topics each, so those show "Part of 10 marks".

export const SYLLABUS_REF = "Kerala PSC syllabus, Staff Nurse Gr II (Cat. 202/2024 etc.)";

export const topicGroups = [
  { id: "behavioural", label: "Modules I–II · Behavioural Sciences" },
  { id: "nursing", label: "Modules III–VIII · Nursing" },
  { id: "professional", label: "Modules IX–X · Education, Research & Administration" },
];

const part = "Part of 10 marks";
export const topics = [
  { id: "anatomy", group: "behavioural", name: "Anatomy & Physiology", ml: "ശരീരശാസ്ത്രം", marksNote: part },
  { id: "microbiology", group: "behavioural", name: "Microbiology", ml: "സൂക്ഷ്മജീവിശാസ്ത്രം", marksNote: part },
  { id: "psychology", group: "behavioural", name: "Psychology", ml: "മനഃശാസ്ത്രം", marksNote: part },
  { id: "sociology", group: "behavioural", name: "Sociology", ml: "സാമൂഹ്യശാസ്ത്രം", marksNote: part },
  { id: "fundamentals", group: "nursing", name: "Fundamentals of Nursing & First Aid", ml: "നഴ്സിംഗ് അടിസ്ഥാനങ്ങൾ, പ്രഥമശുശ്രൂഷ", marks: 10 },
  { id: "community-health", group: "nursing", name: "Community Health Nursing & Nutrition", ml: "സാമൂഹികാരോഗ്യ നഴ്സിംഗ്, പോഷണം", marks: 10 },
  { id: "medical-surgical", group: "nursing", name: "Medical Surgical Nursing", ml: "മെഡിക്കൽ സർജിക്കൽ നഴ്സിംഗ്", marks: 10 },
  { id: "mental-health", group: "nursing", name: "Mental Health Nursing", ml: "മാനസികാരോഗ്യ നഴ്സിംഗ്", marks: 10 },
  { id: "child-health", group: "nursing", name: "Child Health Nursing", ml: "ശിശു ആരോഗ്യ നഴ്സിംഗ്", marks: 10 },
  { id: "midwifery", group: "nursing", name: "Midwifery & Gynaecological Nursing", ml: "മിഡ്‌വൈഫറി, ഗൈനക്കോളജി", marks: 10 },
  { id: "education-research", group: "professional", name: "Nursing Education & Research", ml: "നഴ്സിംഗ് വിദ്യാഭ്യാസം, ഗവേഷണം", marks: 10 },
  { id: "administration", group: "professional", name: "Professional Trends & Ward Management", ml: "പ്രൊഫഷണൽ ട്രെൻഡുകൾ, വാർഡ് മാനേജ്മെന്റ്", marks: 10 },
];
