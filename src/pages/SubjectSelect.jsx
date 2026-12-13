import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { getBank } from "../lib/questionBank";

// Subject list for an exam that Kerala PSC holds separately per subject (HSA). A subject opens like any other
// exam once it is "live" in exams.js and has a bank in banks.js.
function SubjectCard({ subject }) {
  const bank = subject.status === "live" ? getBank(subject.id) : null;
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className={bank ? "rounded-full bg-lume-soft px-2.5 py-1 text-xs font-medium text-ink" : "rounded-full bg-bg px-2.5 py-1 text-xs text-muted"}>
          {bank ? "Available now" : "Coming soon"}
        </span>
        {bank && <span className="text-sm text-muted">{bank.total} questions</span>}
      </div>
      <div className="mt-6">
        <p className={bank ? "font-display text-lg font-semibold tracking-[-0.01em] text-ink" : "font-display font-semibold text-ink/70"}>
          {subject.name}
        </p>
        <p lang="ml" className="mt-0.5 text-sm text-muted">
          {subject.ml}
        </p>
      </div>
    </>
  );

  if (!bank) {
    return (
      <div aria-disabled="true" className="subject-card rounded-[var(--radius-card)] border border-line bg-surface/60 p-5">
        {inner}
      </div>
    );
  }
  return (
    <Link
      to={`/exams/${subject.id}`}
      className="subject-card group rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-soft transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand/40"
    >
      {inner}
    </Link>
  );
}

export default function SubjectSelect({ exam }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".subject-card", { opacity: 0, y: 28 });
        ScrollTrigger.batch(".subject-card", {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out", overwrite: true }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="subjects-title" className="pt-28 pb-10 sm:pt-36">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <Link to="/#exams" className="hover:text-ink">
            Exams
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-ink">{exam.name}</span>
        </nav>

        <SectionHeading as="h1" id="subjects-title" eyebrow={exam.name} title="Choose your subject" onScroll={false} />

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exam.subjects.map((s) => (
            <SubjectCard key={s.id} subject={s} />
          ))}
        </div>
      </Container>
    </section>
  );
}
