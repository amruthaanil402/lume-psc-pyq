import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { examGroups } from "../../data/exams";
import { getBank } from "../../lib/questionBank";

function LiveCard({ exam, meta }) {
  return (
    <Link
      to={`/exams/${exam.id}`}
      className="exam-card group relative flex flex-col justify-between rounded-[var(--radius-card)] border border-brand bg-brand p-5 text-white shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:col-span-2"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-lume" aria-hidden="true" />
          Available now
        </span>
        <span className="text-sm text-white/70">
          {meta}
        </span>
      </div>
      <div className="mt-8">
        <p className="font-display text-2xl font-semibold tracking-[-0.01em]">{exam.name}</p>
        <p lang="ml" className="mt-1 text-white/75">
          {exam.ml}
        </p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 font-medium text-lume">
        Practise now
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}

function SoonCard({ exam }) {
  return (
    <div
      aria-disabled="true"
      className="exam-card flex flex-col justify-between rounded-[var(--radius-card)] border border-line bg-surface/60 p-5"
    >
      <span className="self-start rounded-full bg-bg px-2.5 py-1 text-xs text-muted">Coming soon</span>
      <div className="mt-6">
        <p className="font-display font-semibold text-ink/70">{exam.name}</p>
        <p lang="ml" className="mt-0.5 text-sm text-muted">
          {exam.ml}
        </p>
      </div>
    </div>
  );
}

// The card line for an exam that can be opened, or null. An exam with subjects (HSA) opens once one subject has a bank.
function liveMeta(exam) {
  if (exam.status !== "live") return null;
  if (exam.subjects) {
    const open = exam.subjects.map((s) => (s.status === "live" ? getBank(s.id) : null)).filter(Boolean);
    if (!open.length) return null;
    const total = open.reduce((n, b) => n + b.total, 0);
    return `${open.length} of ${exam.subjects.length} subjects · ${total} questions`;
  }
  const bank = getBank(exam.id);
  return bank ? `${bank.topics.length} topics · ${bank.total} questions` : null;
}

export default function ExamList() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".exam-card", { opacity: 0, y: 32, scale: 0.97 });
        ScrollTrigger.batch(".exam-card", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.06, ease: "power3.out", overwrite: true }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="exams" ref={ref} aria-labelledby="exams-title" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="exams-title"
          eyebrow="Kerala PSC exams"
          title="Pick your exam"
        />
        <div className="mt-14 space-y-12">
          {examGroups.map((group) => (
            <div key={group.id}>
              <h3 className="mb-4 font-display text-sm font-medium tracking-wide text-muted uppercase">{group.label}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {group.exams.map((exam) => {
                  const meta = liveMeta(exam);
                  return meta ? <LiveCard key={exam.id} exam={exam} meta={meta} /> : <SoonCard key={exam.id} exam={exam} />;
                })}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
