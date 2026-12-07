import { banks } from "../data/banks";

/** Current affairs only from the newest papers (2024+) and only when fact-checked. */
function isAllowed(q) {
  if (q.topic !== "current-affairs") return true;
  if (q.factCheck?.status !== "verified") return false;
  if (q.source.type === "sample") return true;
  return Number(q.source.date?.slice(0, 4)) >= 2024;
}

const cache = {};

/** Everything the pages need for one exam, or null if the exam has no bank. */
export function getBank(examId) {
  if (cache[examId]) return cache[examId];
  const b = banks[examId];
  if (!b) return null;
  const questions = b.papers.flatMap((p) => p.questions).filter(isAllowed);
  const counts = questions.reduce((acc, q) => ({ ...acc, [q.topic]: (acc[q.topic] || 0) + 1 }), {});
  return (cache[examId] = {
    ...b,
    topicById: Object.fromEntries(b.topics.map((t) => [t.id, t])),
    questionById: Object.fromEntries(questions.map((q) => [q.id, q])),
    getQuestions: (topicId) => (topicId === "all" ? questions : questions.filter((q) => q.topic === topicId)),
    counts,
    total: questions.length,
    hasRealPyqs: questions.some((q) => q.source.type === "pyq"),
    paperList: b.papers.map(({ code, year, kind, exam, label, questions: qs }) => ({
      code,
      year,
      kind,
      exam,
      label,
      count: qs.filter(isAllowed).length,
    })),
  });
}

/** e.g. "LDC 2023 · 034/2023 · Q97" or "Police Constable 2023 · 127/2023 · Q12" */
export function sourceLabel(q) {
  const s = q.source;
  if (s.type !== "pyq") return "Sample question";
  return `${s.exam || "LDC"} ${s.date.slice(0, 4)} · ${s.paperCode} · Q${s.qNo}`;
}
