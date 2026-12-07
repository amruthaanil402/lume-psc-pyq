// Kerala PSC exams shown on the home page.
// An exam opens at /exams/<id> when it is "live" here AND has a bank in banks.js.
// Everything else is held ("soon") until its question bank is collected.

export const examGroups = [
  {
    id: "10th",
    label: "10th level",
    exams: [
      { id: "ldc", name: "LD Clerk (LDC)", ml: "എൽ.ഡി. ക്ലാർക്ക്", status: "live" },
      { id: "lgs", name: "Last Grade Servants (LGS)", ml: "ലാസ്റ്റ് ഗ്രേഡ് സർവന്റ്സ്", status: "live" },
      { id: "10th-prelims", name: "10th Level Preliminary Exam", ml: "പത്താം തലം പ്രാഥമിക പരീക്ഷ", status: "live" },
      { id: "vfa", name: "Village Field Assistant", ml: "വില്ലേജ് ഫീൽഡ് അസിസ്റ്റന്റ്", status: "live" },
      { id: "bfo", name: "Beat Forest Officer", ml: "ബീറ്റ് ഫോറസ്റ്റ് ഓഫീസർ", status: "live" },
      { id: "fireman", name: "Firefighter (Fireman)", ml: "ഫയർമാൻ", status: "live" },
    ],
  },
  {
    id: "12th",
    label: "12th level",
    exams: [
      { id: "12th-prelims", name: "12th Level Preliminary Exam", ml: "പ്ലസ് ടു തലം പ്രാഥമിക പരീക്ഷ", status: "live" },
      { id: "cpo", name: "Civil Police Officer", ml: "സിവിൽ പോലീസ് ഓഫീസർ", status: "soon" },
      { id: "ceo", name: "Civil Excise Officer", ml: "സിവിൽ എക്സൈസ് ഓഫീസർ", status: "soon" },
      { id: "ld-typist", name: "LD Typist", ml: "എൽ.ഡി. ടൈപ്പിസ്റ്റ്", status: "soon" },
      { id: "veo", name: "Village Extension Officer (VEO)", ml: "വില്ലേജ് എക്സ്റ്റൻഷൻ ഓഫീസർ", status: "soon" },
    ],
  },
  {
    id: "degree",
    label: "Degree level",
    exams: [
      { id: "degree-prelims", name: "Degree Level Preliminary Exam", ml: "ബിരുദതലം പ്രാഥമിക പരീക്ഷ", status: "soon" },
      { id: "secretariat-assistant", name: "Secretariat Assistant", ml: "സെക്രട്ടേറിയറ്റ് അസിസ്റ്റന്റ്", status: "soon" },
      { id: "university-assistant", name: "University Assistant", ml: "യൂണിവേഴ്സിറ്റി അസിസ്റ്റന്റ്", status: "soon" },
      { id: "si", name: "Sub Inspector of Police", ml: "സബ് ഇൻസ്പെക്ടർ", status: "soon" },
      { id: "kas", name: "Kerala Administrative Service (KAS)", ml: "കെ.എ.എസ്.", status: "soon" },
      { id: "board-assistant", name: "Company / Corporation / Board Assistant", ml: "കമ്പനി/ബോർഡ് അസിസ്റ്റന്റ്", status: "soon" },
    ],
  },
  {
    id: "teaching-technical",
    label: "Teaching & technical",
    exams: [
      { id: "lp-up", name: "LP / UP School Teacher", ml: "എൽ.പി./യു.പി. സ്കൂൾ ടീച്ചർ", status: "soon" },
      { id: "hsa", name: "High School Teacher (HSA)", ml: "ഹൈസ്കൂൾ ടീച്ചർ", status: "soon" },
      { id: "staff-nurse", name: "Staff Nurse", ml: "സ്റ്റാഫ് നഴ്സ്", status: "soon" },
      { id: "jhi", name: "Junior Health Inspector", ml: "ജൂനിയർ ഹെൽത്ത് ഇൻസ്പെക്ടർ", status: "soon" },
      { id: "pharmacist", name: "Pharmacist", ml: "ഫാർമസിസ്റ്റ്", status: "soon" },
      { id: "kseb-se", name: "KSEB Sub Engineer", ml: "കെ.എസ്.ഇ.ബി. സബ് എഞ്ചിനീയർ", status: "soon" },
    ],
  },
];
