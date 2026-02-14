import { useLayoutEffect, useRef } from "react";
import Section from "./Section.jsx";
import { eventData } from "../data/event.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { gsap } from "../lib/gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function Schedule() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-item",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 78%" },
        }
      );

      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={ref}>
      <Section
        id="schedule"
        eyebrow="Timeline"
        title="Simple schedule. Smooth flow."
        subtitle="Everything is planned: check-in → build → demo → results."
      >
        <div className="relative rounded-3xl glass p-6 soft-ring">
          <div className="relative pl-8">
            {/* vertical line */}
            <div className="absolute left-3 top-2 bottom-2 w-[2px] bg-white/10 rounded-full overflow-hidden">
              <div className="timeline-progress absolute inset-0 bg-gradient-to-b from-cyan-300/80 via-purple-300/70 to-emerald-300/70" />
            </div>

            <div className="space-y-5">
              {eventData.schedule.map((s) => (
                <div key={s.title} className="timeline-item flex gap-4">
                  <div className="mt-1 h-3 w-3 rounded-full bg-white/20 soft-ring relative">
                    <div className="absolute inset-0 rounded-full bg-cyan-300/30 blur-[6px]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-semibold">{s.title}</div>
                      <div className="text-xs text-white/60">{s.time}</div>
                    </div>
                    <div className="mt-1 text-sm text-white/65">{s.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
