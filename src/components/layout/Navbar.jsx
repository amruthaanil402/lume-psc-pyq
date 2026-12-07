import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { ButtonLink } from "../ui/Button";

export default function Navbar() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!prefersReducedMotion()) {
        gsap.from(".nav-inner", { y: -16, opacity: 0, duration: 0.8, ease: "power3.out" });
      }
      const slide = gsap.quickTo(el, "yPercent", { duration: 0.35, ease: "power3.out" });
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          el.dataset.scrolled = y > 40 ? "true" : "false";
          if (!prefersReducedMotion()) slide(self.direction === 1 && y > 160 ? -110 : 0);
        },
      });
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      data-scrolled="false"
      className="fixed inset-x-0 top-0 z-40 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300 data-[scrolled=true]:border-line data-[scrolled=true]:bg-bg/80 data-[scrolled=true]:backdrop-blur-md"
    >
      <nav className="nav-inner mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main">
        <Link to="/" aria-label="LUME Learning home" className="flex items-center">
          <img src="/brand/lume-logo.png" alt="LUME" className="h-7 w-auto sm:h-8" width="1547" height="427" />
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link to="/#exams" className="hidden rounded-lg px-3 py-2 text-[15px] text-muted transition-colors hover:text-ink sm:block">
            Exams
          </Link>
          <ButtonLink to="/exams/ldc" className="px-4 py-2.5 text-sm">
            Practise LDC
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
