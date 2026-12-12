import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "../../lib/gsap";

/** Eyebrow + title + subtitle with the shared "Lume reveal" (lines slide up out of a mask). */
export default function SectionHeading({ id, eyebrow, title, subtitle, as: Tag = "h2", align = "left", onScroll = true }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".sh-title", { type: "lines", mask: "lines", linesClass: "line-mask-inner" });
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: onScroll ? { trigger: ref.current, start: "top 85%", once: true } : undefined,
        });
        if (eyebrow) tl.from(".sh-eyebrow", { y: 10, opacity: 0, duration: 0.5 });
        tl.from(split.lines, { yPercent: 100, duration: 0.9, stagger: 0.06, ease: "expo.out" }, eyebrow ? "-=0.25" : 0);
        if (subtitle) tl.from(".sh-sub", { y: 14, opacity: 0, duration: 0.6 }, "-=0.6");
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="sh-eyebrow mb-3 font-display text-sm font-medium tracking-wide text-brand uppercase">{eyebrow}</p>
      )}
      <Tag id={id} className="sh-title font-display text-[32px] leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-[44px]">
        {title}
      </Tag>
      {subtitle && <p className="sh-sub mt-4 text-[17px] leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}
