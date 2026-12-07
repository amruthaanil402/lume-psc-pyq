import { gsap, prefersReducedMotion } from "./gsap";

const COLORS = ["#e8cf1f", "#f5df4d", "#1f9d6b", "#4cc38a", "#045e89", "#fbf3c4"];
const STAR = "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)";

/** Bursts glitter out of an element. Lasts `duration` seconds, then cleans itself up. */
export function glitterBurst(el, { count = 34, duration = 1 } = {}) {
  if (!el || prefersReducedMotion()) return;

  const rect = el.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "60", overflow: "hidden" });
  document.body.appendChild(layer);

  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const tl = gsap.timeline({ onComplete: () => layer.remove() });

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    const star = Math.random() > 0.45;
    const size = gsap.utils.random(star ? 8 : 4, star ? 14 : 8);
    Object.assign(p.style, {
      position: "absolute",
      left: `${cx}px`,
      top: `${cy}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: gsap.utils.random(COLORS),
      borderRadius: star ? "0" : "50%",
      clipPath: star ? STAR : "none",
    });
    layer.appendChild(p);

    const startX = gsap.utils.random(-rect.width * 0.42, rect.width * 0.42);
    const angle = gsap.utils.random(-Math.PI, 0); // mostly upwards
    const dist = gsap.utils.random(50, 150);

    gsap.set(p, { xPercent: -50, yPercent: -50, x: startX, y: 0, scale: 0 });
    tl.to(p, { scale: 1, duration: 0.12, ease: "back.out(3)" }, 0)
      .to(
        p,
        {
          x: startX + Math.cos(angle) * dist,
          y: Math.sin(angle) * dist + gsap.utils.random(10, 40),
          rotation: gsap.utils.random(-220, 220),
          duration: duration * 0.95,
          ease: "power3.out",
        },
        0,
      )
      .to(p, { opacity: 0, scale: 0.3, duration: duration * 0.4, ease: "power1.in" }, duration * 0.55);
  }
}
