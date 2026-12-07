import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "../../lib/gsap";
import Container from "../ui/Container";
import { ButtonLink } from "../ui/Button";

// Real question: LDC Main 2023 (034/2023), Q97
const previewOptions = [
  { text: "മടിശീല", state: "idle" },
  { text: "മടിച്ചീല", state: "idle" },
  { text: "മടിശ്ചീല", state: "idle" },
  { text: "മടിശ്ശീല", state: "correct" },
];

function MiniCard({ className = "", children }) {
  return (
    <div className={`hero-card absolute rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-soft ${className}`}>
      {children}
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".hero-title", { type: "lines", mask: "lines" });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-eyebrow", { y: 12, opacity: 0, duration: 0.5, delay: 0.15 })
          .from(split.lines, { yPercent: 100, duration: 1.2, stagger: 0.08, ease: "expo.out" }, "-=0.2")
          .from([".hero-sub", ".hero-cta"], { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.8")
          .from(".hero-glow", { scale: 0.6, opacity: 0, duration: 1.2 }, "-=0.8")
          .from(".hero-card", { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "expo.out" }, "<")
          .add(() => {
            gsap.to(".hero-glow", { scale: 1.08, opacity: 0.8, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
          });

        gsap.utils.toArray(".hero-card").forEach((card, i) => {
          gsap.to(card, {
            yPercent: -(i + 1) * 8,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.6 },
          });
        });
        ScrollTrigger.refresh();
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="hero-title" className="overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="hero-eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-lume" aria-hidden="true" />
            Kerala PSC · Previous year questions
          </p>
          <h1
            id="hero-title"
            className="hero-title font-display text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] text-ink sm:text-[52px] xl:text-[64px]"
          >
            Every question PSC asked before. <span className="text-brand">Practise it here.</span>
          </h1>
          <p className="hero-sub mt-6 max-w-xl text-[17px] leading-relaxed text-muted sm:text-lg">
            Practise topic by topic from the official syllabus, see the right answer instantly,
            and get the ones you miss again until you get them right.
          </p>
          <div className="hero-cta mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/exams/ldc">Start practising LDC</ButtonLink>
            <ButtonLink to="/#exams" variant="secondary">
              See all exams
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto h-[360px] w-full max-w-[440px] sm:h-[420px]" aria-hidden="true">
          <div className="hero-glow absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lume/40 blur-3xl" />
          <MiniCard className="top-2 left-6 w-[78%] rotate-[-7deg] opacity-70">
            <div className="h-3 w-24 rounded-full bg-line" />
            <div className="mt-3 h-3 w-40 rounded-full bg-line" />
          </MiniCard>
          <MiniCard className="top-8 right-2 w-[80%] rotate-[5deg] opacity-85">
            <div className="h-3 w-28 rounded-full bg-brand-soft" />
            <div className="mt-3 h-3 w-44 rounded-full bg-line" />
          </MiniCard>
          <MiniCard className="top-20 left-1/2 w-[92%] -translate-x-1/2">
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="font-medium text-brand">Malayalam</span>
              <span>LDC 2023 · Q97</span>
            </div>
            <p lang="ml" className="mt-3 font-medium text-ink">
              മടി + ശീല ചേർത്തെഴുതിയ രൂപമാണ് :
            </p>
            <ul className="mt-4 space-y-2">
              {previewOptions.map((o, i) => (
                <li
                  key={o.text}
                  lang="ml"
                  className={`flex items-center gap-3 rounded-[var(--radius-chip)] border px-3 py-2 text-sm ${
                    o.state === "correct" ? "border-correct bg-correct text-white" : "border-line text-ink"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-md text-xs font-semibold ${
                      o.state === "correct" ? "bg-white/20" : "bg-bg text-muted"
                    }`}
                  >
                    {"ABCD"[i]}
                  </span>
                  {o.text}
                </li>
              ))}
            </ul>
          </MiniCard>
        </div>
      </Container>
    </section>
  );
}
