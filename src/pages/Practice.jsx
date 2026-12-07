import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import Container from "../components/ui/Container";
import PreviewNotice from "../components/quiz/PreviewNotice";
import SessionSummary from "../components/quiz/SessionSummary";
import { getBank, sourceLabel } from "../lib/questionBank";
import { displayOptions, requeue, shuffle } from "../lib/quizQueue";
import { glitterBurst } from "../lib/glitter";

const LETTERS = ["A", "B", "C", "D"];
const CORRECT_PAUSE_MS = 1000;
const WRONG_PAUSE_MS = 1800;

const newSession = (pool) => ({
  key: Date.now(),
  queue: shuffle(pool.map((q) => q.id)),
  pos: 0,
  attempts: {}, // id → wrong attempts so far
  solved: {}, // id → wrong attempts before getting it right
  phase: "answering", // answering | correct | wrong | done
  picked: null,
});

// Remount on exam/topic change so each topic starts a fresh session.
export default function PracticeRoute() {
  const { examId, topicId } = useParams();
  const bank = getBank(examId);
  if (!bank) return <Navigate to="/" replace />;
  return <Practice key={`${examId}/${topicId}`} bank={bank} topicId={topicId} />;
}

function Practice({ bank, topicId }) {
  const { topicById, questionById } = bank;
  const examPath = `/exams/${bank.id}`;
  const topic = topicId === "all" ? { id: "all", name: "All topics", ml: "എല്ലാ വിഷയങ്ങളും" } : topicById[topicId];
  const pool = useMemo(() => (topic ? bank.getQuestions(topic.id) : []), [bank, topic]);
  const [s, setS] = useState(() => newSession(pool));

  const ref = useRef(null);
  const optionRefs = useRef([]);
  const timer = useRef(null);

  const question = s.phase === "done" ? null : questionById[s.queue[s.pos]];
  const options = useMemo(() => (question ? displayOptions(question) : []), [question, s.pos, s.key]); // eslint-disable-line react-hooks/exhaustive-deps
  // A repeat = missed on an earlier showing (not the miss that just happened)
  const isRepeat = question ? (s.attempts[question.id] || 0) - (s.phase === "wrong" ? 1 : 0) > 0 : false;
  const solvedCount = Object.keys(s.solved).length;

  useEffect(() => () => clearTimeout(timer.current), []);

  const advance = useCallback((mutate = (x) => x) => {
    setS((prev) => {
      const next = mutate(prev);
      const pos = next.pos + 1;
      if (pos >= next.queue.length) return { ...next, phase: "done", picked: null };
      return { ...next, pos, phase: "answering", picked: null };
    });
  }, []);

  const choose = useCallback(
    (i) => {
      if (s.phase !== "answering" || !question) return;
      const btn = optionRefs.current[i];
      if (options[i].correct) {
        setS((prev) => ({
          ...prev,
          phase: "correct",
          picked: i,
          solved: { ...prev.solved, [question.id]: prev.attempts[question.id] || 0 },
        }));
        glitterBurst(btn, { duration: CORRECT_PAUSE_MS / 1000 });
        if (!prefersReducedMotion()) gsap.fromTo(btn, { scale: 1 }, { scale: 1.03, duration: 0.15, yoyo: true, repeat: 1, ease: "power2.out" });
        timer.current = setTimeout(() => advance(), CORRECT_PAUSE_MS);
      } else {
        setS((prev) => ({
          ...prev,
          phase: "wrong",
          picked: i,
          attempts: { ...prev.attempts, [question.id]: (prev.attempts[question.id] || 0) + 1 },
        }));
        if (!prefersReducedMotion()) gsap.fromTo(btn, { x: 0 }, { x: 6, duration: 0.06, repeat: 5, yoyo: true, ease: "sine.inOut", clearProps: "x" });
        // Show red + light green for a moment, then move on and bring this question back later.
        timer.current = setTimeout(
          () => advance((prev) => ({ ...prev, queue: requeue(prev.queue, prev.pos, prev.queue[prev.pos]) })),
          WRONG_PAUSE_MS,
        );
      }
    },
    [s.phase, question, options, advance],
  );

  // Keyboard: 1–4 or A–D to answer
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const i = ["1", "2", "3", "4"].indexOf(k) >= 0 ? Number(k) - 1 : ["a", "b", "c", "d"].indexOf(k);
      if (i >= 0 && i < options.length) choose(i);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose, options.length]);

  // New question slides in
  useGSAP(
    () => {
      if (prefersReducedMotion() || !question) return;
      gsap.fromTo(".q-card", { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" });
      gsap.fromTo(".q-option", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.15, ease: "power2.out" });
    },
    { scope: ref, dependencies: [s.pos, s.key, s.phase === "done"] },
  );

  // Progress bar
  useGSAP(
    () => {
      const ratio = pool.length ? solvedCount / pool.length : 0;
      gsap.to(".q-progress", { scaleX: ratio, duration: prefersReducedMotion() ? 0 : 0.6, ease: "power3.out" });
    },
    { scope: ref, dependencies: [solvedCount, pool.length] },
  );

  if (!topic) return <Navigate to={examPath} replace />;

  const optionClass = (i) => {
    const o = options[i];
    const base =
      "q-option flex w-full items-center gap-4 rounded-[var(--radius-chip)] border px-4 py-3.5 text-left text-[16px] transition-colors duration-200";
    if (s.phase === "answering") return `${base} border-line bg-surface hover:border-brand/50 hover:bg-brand-soft/60 cursor-pointer`;
    if (s.phase === "correct" && i === s.picked) return `${base} border-correct bg-correct text-white`;
    if (s.phase === "wrong" && i === s.picked) return `${base} border-wrong bg-wrong text-white`;
    if (s.phase === "wrong" && o.correct) return `${base} border-correct bg-correct-soft text-ink`;
    return `${base} border-line bg-surface opacity-55`;
  };

  return (
    <section ref={ref} aria-labelledby="practice-title" className="pt-24 pb-10 sm:pt-28">
      <Container className="max-w-[760px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to={examPath} className="text-sm text-muted hover:text-ink">
            ← Topics
          </Link>
          <p className="text-sm text-muted">
            <span className="font-medium text-ink">{solvedCount}</span> / {pool.length} mastered
          </p>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="q-progress h-full origin-left scale-x-0 rounded-full bg-brand" />
        </div>

        <h1 id="practice-title" className="mt-8 font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">
          {topic.name}
          <span lang="ml" className="ml-3 align-middle text-base font-normal text-muted">
            {topic.ml}
          </span>
        </h1>

        <PreviewNotice bank={bank} className="mt-5" />

        {pool.length === 0 ? (
          <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-surface p-8 text-center">
            <p className="font-medium text-ink">Questions for this topic are coming soon.</p>
            <Link to={examPath} className="mt-3 inline-block text-brand hover:underline">
              Choose another topic
            </Link>
          </div>
        ) : s.phase === "done" ? (
          <SessionSummary bank={bank} session={s} total={pool.length} onRestart={() => setS(newSession(pool))} />
        ) : (
          <article className="q-card mt-8 rounded-[var(--radius-panel)] border border-line bg-surface p-5 shadow-soft sm:p-8" aria-live="polite">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand">
                {topicById[question.topic]?.name}
              </span>
              <span className="rounded-full bg-bg px-2.5 py-1 text-muted">{sourceLabel(question)}</span>
              {isRepeat && <span className="rounded-full bg-lume-soft px-2.5 py-1 font-medium text-ink">Try again</span>}
              <span className="ml-auto text-muted">
                Question {s.pos + 1} of {s.queue.length}
              </span>
            </div>

            <p lang={question.lang} className="mt-5 text-[18px] leading-relaxed font-medium whitespace-pre-line text-ink sm:text-xl">
              {question.question}
            </p>

            <ul className="mt-6 space-y-2.5">
              {options.map((o, i) => (
                <li key={`${s.key}-${s.pos}-${i}`}>
                  <button
                    type="button"
                    ref={(el) => (optionRefs.current[i] = el)}
                    className={optionClass(i)}
                    onClick={() => choose(i)}
                    disabled={s.phase !== "answering"}
                    aria-label={`Option ${LETTERS[i]}: ${o.text}`}
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-black/5 text-sm font-semibold">
                      {s.phase === "correct" && i === s.picked ? "✓" : LETTERS[i]}
                    </span>
                    <span lang={question.lang}>{o.text}</span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="sr-only" role="status">
              {s.phase === "correct"
                ? "Correct!"
                : s.phase === "wrong"
                  ? `Wrong answer. The correct answer is ${options.find((o) => o.correct)?.text}.`
                  : ""}
            </p>
            <p className="mt-6 hidden text-xs text-muted sm:block">Tip: press 1–4 or A–D to answer.</p>
          </article>
        )}
      </Container>
    </section>
  );
}
