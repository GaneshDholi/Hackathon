import { useLayoutEffect, useRef } from "react";
import Section from "./Section.jsx";
import { eventData } from "../data/event.js";
import { gsap } from "../lib/gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function People() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".person-card",
        { y: 14, opacity: 0, rotateX: 6 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <Section
        id="people"
        eyebrow="Judges & Mentors"
        title="People who’ll push your idea forward"
        subtitle="Guidance on product, tech, pitch, and execution."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eventData.people.map((p) => (
            <PersonCard key={p.name} p={p} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function PersonCard({ p }) {
  return (
    <div className="person-card group rounded-3xl glass p-5 soft-ring transition hover:shadow-neon">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">{p.name}</div>
          <div className="mt-1 text-xs text-white/60">{p.role}</div>
        </div>

        <div className="h-10 w-10 rounded-2xl bg-white/5 soft-ring flex items-center justify-center">
          <span className="text-xs text-white/70">↗</span>
        </div>
      </div>

      {/* Fake portrait (replace with image later) */}
      <div className="mt-4 rounded-2xl bg-white/5 soft-ring overflow-hidden">
        <div className="h-28 w-full bg-gradient-to-br from-white/5 via-white/3 to-white/0" />
      </div>

      <div className="mt-4 text-sm text-white/70">{p.org}</div>
      <div className="mt-2 inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 soft-ring">
        {p.tag}
      </div>

      <div className="mt-4 h-1 w-full rounded-full bg-white/10 overflow-hidden">
        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-400/80 via-purple-400/70 to-emerald-400/70 opacity-60 group-hover:opacity-100 transition" />
      </div>
    </div>
  );
}
