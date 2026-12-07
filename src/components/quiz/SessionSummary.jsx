import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { Button, ButtonLink } from "../ui/Button";
export default function SessionSummary({ bank, session, total, onRestart }) {
  const { questionById } = bank;
  const ref = useRef(null);
  const entries = Object.entries(session.solved);
  const firstTry = entries.filter(([, wrong]) => wrong === 0).length;
  const repeated = entries.filter(([, wrong]) => wrong > 0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".sum-item", { y: 20, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" });
        const n = { v: 0 };
        gsap.to(n, {
          v: firstTry,
          duration: 1,
          ease: "power2.out",
          snap: { v: 1 },
          onUpdate: () => {
            const el = ref.current?.querySelector(".sum-count");
            if (el) el.textContent = n.v;
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="mt-8 rounded-[var(--radius-panel)] border border-line bg-surface p-6 shadow-soft sm:p-8">
      <p className="sum-item font-display text-sm font-medium tracking-wide text-brand uppercase">Session complete</p>
      <h2 className="sum-item mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
        All {total} questions answered correctly
      </h2>

      <div className="sum-item mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-[var(--radius-card)] bg-correct-soft p-4">
          <p className="font-display text-3xl font-semibold text-correct">
            <span className="sum-count">{firstTry}</span>
          </p>
          <p className="text-sm text-ink">right the first time</p>
        </div>
        <div className="rounded-[var(--radius-card)] bg-lume-soft p-4">
          <p className="font-display text-3xl font-semibold text-ink">{repeated.length}</p>
          <p className="text-sm text-ink">needed another try</p>
        </div>
      </div>

      {repeated.length > 0 && (
        <div className="sum-item mt-6">
          <p className="text-sm font-medium text-ink">Revise these</p>
          <ul className="mt-2 divide-y divide-line rounded-[var(--radius-card)] border border-line">
            {repeated.map(([id, wrong]) => {
              const q = questionById[id];
              return (
                <li key={id} className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
                  <span lang={q.lang} className="whitespace-pre-line text-ink">
                    {q.question}
                    <span lang={q.lang} className="mt-1 block text-correct">
                      {q.options[q.answer]}
                    </span>
                  </span>
                  <span className="shrink-0 text-muted">
                    {wrong} {wrong === 1 ? "miss" : "misses"}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="sum-item mt-8 flex flex-wrap gap-3">
        <Button onClick={onRestart}>Practise again</Button>
        <ButtonLink to={`/exams/${bank.id}`} variant="secondary">
          Choose another topic
        </ButtonLink>
      </div>
    </div>
  );
}
