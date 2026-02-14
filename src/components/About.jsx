import { useLayoutEffect, useRef } from "react";
import Section from "./Section.jsx";
import { eventData } from "../data/event.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { gsap } from "../lib/gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={ref}>
      <Section
        id="about"
        eyebrow="Overview"
        title="A hackathon that feels like a festival of builders"
        subtitle="One page. Crystal-clear info. Premium motion. No clutter."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-3xl glass p-6 soft-ring">
            <div className="text-sm font-semibold text-white/90">What you’ll do</div>
            <p className="mt-2 text-white/70">
              Build a working prototype in 24 hours. Validate ideas with mentors,
              ship a demo, and pitch it like a product.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/5 p-4 soft-ring">
                <div className="text-xs text-white/60">Date</div>
                <div className="mt-1 text-sm font-semibold">{eventData.date}</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 soft-ring">
                <div className="text-xs text-white/60">Venue</div>
                <div className="mt-1 text-sm font-semibold">{eventData.venue}</div>
              </div>
            </div>
          </div>

          <div className="reveal rounded-3xl glass p-6 soft-ring">
            <div className="text-sm font-semibold text-white/90">Why join?</div>
            <ul className="mt-3 space-y-3 text-white/70">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Mentorship + checkpoints so you don’t get stuck.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-300" />
                Real tracks + open innovation so everyone can play.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Build portfolio projects and win prizes + swag.
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
