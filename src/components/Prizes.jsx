import { useLayoutEffect, useRef } from "react";
import Section from "./Section.jsx";
import { eventData } from "../data/event.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { gsap } from "../lib/gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function Prizes() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".prize-card",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={ref}>
      <Section
        id="prizes"
        eyebrow="Rewards"
        title="Prizes, swags, and bragging rights"
        subtitle="Win cash prizes, goodies, and a killer portfolio story."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {eventData.prizes.map((p) => (
            <div
              key={p.label}
              className="prize-card rounded-3xl glass p-6 soft-ring hover:shadow-neon transition"
            >
              <div className="text-xs text-white/60">{p.label}</div>
              <div className="mt-2 text-2xl font-semibold">{p.value}</div>
              <div className="mt-3 text-sm text-white/65">
                Premium evaluation on execution + impact + clarity.
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
