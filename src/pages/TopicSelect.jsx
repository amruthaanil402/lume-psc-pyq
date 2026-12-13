import { useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { getBank } from "../lib/questionBank";
import { findExam, findParentExam } from "../data/exams";
import SubjectSelect from "./SubjectSelect";

function TopicCard({ examId, topic, count }) {
  const disabled = count === 0;
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-lume-soft px-2.5 py-1 text-xs font-medium text-ink">{topic.marks != null ? `${topic.marks} marks` : topic.marksNote}</span>
        <span className="text-sm text-muted">{disabled ? "Coming soon" : `${count} questions`}</span>
      </div>
      <div className="mt-6">
        <p className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">{topic.name}</p>
        <p lang="ml" className="mt-0.5 text-sm text-muted">
          {topic.ml}
        </p>
      </div>
    </>
  );

  if (disabled) {
    return (
      <div aria-disabled="true" className="topic-card rounded-[var(--radius-card)] border border-line bg-surface/60 p-5 opacity-70">
        {inner}
      </div>
    );
  }
  return (
    <Link
      to={`/exams/${examId}/practice/${topic.id}`}
      className="topic-card group rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-soft transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand/40"
    >
      {inner}
    </Link>
  );
}

export default function TopicSelectRoute() {
  const { examId } = useParams();
  const bank = getBank(examId);
  if (!bank) {
    // an exam split by subject (HSA) lists its subjects here
    const exam = findExam(examId);
    if (exam?.subjects && exam.status === "live") return <SubjectSelect key={examId} exam={exam} />;
    return <Navigate to="/" replace />;
  }
  return <TopicSelect key={examId} bank={bank} />;
}

function TopicSelect({ bank }) {
  const ref = useRef(null);
  const { counts, topics, topicGroups } = bank;
  const parent = findParentExam(bank.id);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".all-card", { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.3 });
        gsap.set(".topic-card", { opacity: 0, y: 28 });
        ScrollTrigger.batch(".topic-card", {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out", overwrite: true }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="topics-title" className="pt-28 pb-10 sm:pt-36">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <Link to="/#exams" className="hover:text-ink">
            Exams
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          {parent && (
            <>
              <Link to={`/exams/${parent.id}`} className="hover:text-ink">
                {parent.name}
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
            </>
          )}
          <span className="text-ink">{bank.name}</span>
        </nav>

        <SectionHeading
          as="h1"
          id="topics-title"
          eyebrow={bank.short === bank.name ? bank.name : `${bank.name} · ${bank.short}`}
          title="Choose a topic"
          onScroll={false}
        />

        <Link
          to={`/exams/${bank.id}/practice/all`}
          className="all-card group mt-8 flex flex-col gap-4 rounded-[var(--radius-panel)] bg-brand p-6 text-white shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <p className="font-display text-2xl font-semibold">All topics, mixed</p>
            <p className="mt-1 text-white/75">Practise like the real exam: questions from every part of the syllabus.</p>
          </div>
          <span className="inline-flex items-center gap-2 font-medium text-lume">
            {bank.total} questions
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>

        <div className="mt-14 space-y-12">
          {topicGroups.map((group) => (
            <div key={group.id}>
              <h2 className="mb-4 font-display text-sm font-medium tracking-wide text-muted uppercase">{group.label}</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {topics
                  .filter((t) => t.group === group.id)
                  .map((t) => (
                    <TopicCard key={t.id} examId={bank.id} topic={t} count={counts[t.id] || 0} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
