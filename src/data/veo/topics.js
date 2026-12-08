// Village Extension Officer topics. Kerala PSC has not published a detailed VEO syllabus (checked 2026-12-08:
// syllabus listing, 2021/2022 filters, site search). With the client's approval the topics follow the layout of
// the 2021 VEO main exam (136/2021): Part I general knowledge in the LDC sections (50 questions), arithmetic 10,
// English 10, Malayalam 10 and a rural development section (20). Each topic's badge shows how many questions it
// had in that paper (marksNote), not official marks. Topic ids match ldc/topics.js; rural-development is new.

export const SYLLABUS_REF = "the 2021 VEO main exam, 136/2021";

export const SYLLABUS_NOTE =
  "Kerala PSC has not published a detailed syllabus for Village Extension Officer, so topics follow the 2021 VEO main exam (136/2021). Badges show how many questions each topic had in that paper.";

export const topicGroups = [
  { id: "gk", label: "Part I · General Knowledge" },
  { id: "maths", label: "Part II · Arithmetic & Mental Ability" },
  { id: "english", label: "Part III · General English" },
  { id: "malayalam", label: "Part IV · Regional Language" },
  { id: "special", label: "Part V · Rural Development" },
];

const n = (k) => `${k} Qs in 2021 exam`;

export const topics = [
  { id: "history", group: "gk", name: "History", ml: "ചരിത്രം", marksNote: n(5) },
  { id: "geography", group: "gk", name: "Geography", ml: "ഭൂമിശാസ്ത്രം", marksNote: n(5) },
  { id: "economics", group: "gk", name: "Economics", ml: "ധനതത്വശാസ്ത്രം", marksNote: n(5) },
  { id: "constitution", group: "gk", name: "Indian Constitution", ml: "ഇന്ത്യൻ ഭരണഘടന", marksNote: n(5) },
  { id: "kerala-governance", group: "gk", name: "Kerala: Governance & Administration", ml: "കേരളം: ഭരണവും ഭരണസംവിധാനങ്ങളും", marksNote: n(4) },
  { id: "biology-health", group: "gk", name: "Biology & Public Health", ml: "ജീവശാസ്ത്രവും പൊതുജനാരോഗ്യവും", marksNote: n(5) },
  { id: "physics", group: "gk", name: "Physics", ml: "ഭൗതികശാസ്ത്രം", marksNote: n(3) },
  { id: "chemistry", group: "gk", name: "Chemistry", ml: "രസതന്ത്രം", marksNote: n(3) },
  { id: "arts-culture", group: "gk", name: "Arts, Sports, Literature & Culture", ml: "കല, കായികം, സാഹിത്യം, സംസ്കാരം", marksNote: n(6) },
  { id: "computer", group: "gk", name: "Computer Basics", ml: "കമ്പ്യൂട്ടർ: അടിസ്ഥാന വിവരങ്ങൾ", marksNote: n(4) },
  { id: "important-acts", group: "gk", name: "Important Acts", ml: "സുപ്രധാന നിയമങ്ങൾ", marksNote: n(5) },
  { id: "current-affairs", group: "gk", name: "Current Affairs", ml: "ആനുകാലിക വിഷയങ്ങൾ", marksNote: "Asked within GK" },
  { id: "maths-reasoning", group: "maths", name: "Simple Arithmetic, Mental Ability & Reasoning", ml: "ലഘുഗണിതവും മാനസികശേഷിയും", marksNote: n(10) },
  { id: "english", group: "english", name: "General English", ml: "ജനറൽ ഇംഗ്ലീഷ്", marksNote: n(10) },
  { id: "malayalam", group: "malayalam", name: "Malayalam", ml: "മലയാളം", marksNote: n(10) },
  { id: "rural-development", group: "special", name: "Rural Development & Panchayati Raj", ml: "ഗ്രാമവികസനവും പഞ്ചായത്ത് രാജും", marksNote: n(20) },
];

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
