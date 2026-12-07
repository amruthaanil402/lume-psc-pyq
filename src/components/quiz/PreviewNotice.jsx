const sum = (list) => list.reduce((n, p) => n + p.count, 0);
const years = (list) => {
  const ys = [...new Set(list.map((p) => p.year))].sort();
  return ys.length > 1 ? `${ys[0]}–${ys[ys.length - 1]}` : `${ys[0]}`;
};
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Tells the learner which official papers an exam's questions come from. */
export default function PreviewNotice({ bank, className = "" }) {
  if (!bank.hasRealPyqs) {
    return (
      <p className={`rounded-[var(--radius-chip)] border border-lume/60 bg-lume-soft px-4 py-3 text-sm text-ink ${className}`}>
        <strong className="font-semibold">Preview:</strong> sample questions only. Previous year questions are being added.
      </p>
    );
  }
  const own = bank.paperList.filter((p) => p.kind === "own");
  const other = bank.paperList.filter((p) => p.kind === "other");
  return (
    <p className={`rounded-[var(--radius-chip)] border border-line bg-surface px-4 py-3 text-sm text-muted ${className}`}>
      <strong className="font-semibold text-ink">{bank.total} previous year questions.</strong>{" "}
      {own.length > 0 && (
        <>
          {sum(own)} from {plural(own.length, `${bank.short} paper`)} ({own.map((p) => p.code).join(", ")})
          {other.length > 0 ? " and " : ""}
        </>
      )}
      {other.length > 0 && (
        <>
          {sum(other)} {bank.short}-syllabus questions from {plural(other.length, "paper")} of other PSC exams ({years(other)}:{" "}
          {[...new Set(other.map((p) => p.exam))].join(", ")})
        </>
      )}
      . Answers follow Kerala PSC's official answer keys.
    </p>
  );
}
