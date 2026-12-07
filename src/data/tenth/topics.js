// 10th Level Preliminary Exam topics. Kerala PSC uses one detailed syllabus for its
// SSLC-level posts: General Knowledge, Current Affairs & Kerala Renaissance 60 marks,
// General Science 20, Simple Arithmetic & Mental Ability 20. Taken from the detailed
// syllabus for Store Keeper / Attender Gr II / Salesman Gr II (Cat. 377/2024, 037/2024,
// 199/2024, 328/2024); the LGS syllabus (Cat. 66/2022) has the same sections and marks,
// so the topic ids match src/data/lgs/topics.js.

export const SYLLABUS_REF =
  "Kerala PSC detailed syllabus for SSLC-level posts (Store Keeper / Attender Gr II, Category No. 377/2024 etc.)";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge, Current Affairs & Kerala Renaissance" },
  { id: "science", label: "Part II · General Science" },
  { id: "maths", label: "Part III · Simple Arithmetic & Mental Ability" },
];

export const topics = [
  { id: "current-affairs", group: "gk", name: "Current Affairs", ml: "ആനുകാലിക സംഭവങ്ങൾ", marks: 10 },
  { id: "india-geography", group: "gk", name: "India: Geography, Energy, Transport & Industry", ml: "ഇന്ത്യ: ഭൂമിശാസ്ത്രം, ഊർജം, ഗതാഗതം, വ്യവസായം", marks: 10 },
  { id: "india-history", group: "gk", name: "Freedom Struggle & Independent India", ml: "സ്വാതന്ത്ര്യസമരവും സ്വതന്ത്ര ഇന്ത്യയും", marks: 10 },
  { id: "civics", group: "gk", name: "Rights, National Symbols & Commissions", ml: "പൗരാവകാശങ്ങൾ, ദേശീയ ചിഹ്നങ്ങൾ, കമ്മീഷനുകൾ", marks: 10 },
  { id: "kerala", group: "gk", name: "Kerala: Basic Facts", ml: "കേരളം: അടിസ്ഥാന വിവരങ്ങൾ", marks: 10 },
  { id: "kerala-renaissance", group: "gk", name: "Kerala Renaissance & Freedom Movement", ml: "കേരള നവോത്ഥാനം", marks: 10 },
  { id: "natural-science", group: "science", name: "Natural Science", ml: "ജീവശാസ്ത്രവും ആരോഗ്യവും", marks: 10 },
  { id: "physical-science", group: "science", name: "Physical Science", ml: "ഭൗതികശാസ്ത്രവും രസതന്ത്രവും", marks: 10 },
  { id: "arithmetic", group: "maths", name: "Simple Arithmetic", ml: "ലഘുഗണിതം", marks: 10 },
  { id: "mental-ability", group: "maths", name: "Mental Ability & Observation", ml: "മാനസികശേഷിയും നിരീക്ഷണപാടവവും", marks: 10 },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
