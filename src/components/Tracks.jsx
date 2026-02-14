import { useLayoutEffect, useRef } from "react";
import Section from "./Section.jsx";
import { eventData } from "../data/event.js";
import { Shield, Brain, HeartPulse, Globe, Leaf, Cpu } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const iconMap = [
  Brain, Shield, HeartPulse, Globe, Leaf, Cpu,
  Brain, Shield, HeartPulse, Globe, Leaf, Cpu
];

export default function Tracks() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el.querySelectorAll(".trk"),
      { y: 14, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top 75%" },
      }
    );
  }, []);

  return (
    <div ref={ref}>
      <Section
        id="tracks"
        eyebrow="Tracks"
        title="Pick a track. Build something real."
        subtitle="Clean cards, clear hierarchy, premium spacing."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eventData.tracks.map((t, i) => {
            const Icon = iconMap[i % iconMap.length];
            return (
              <div key={t} className="trk rounded-3xl bg-white/5 p-5 soft-ring hover:bg-white/7 transition">
                <div className="flex items-start justify-between">
                  <div className="h-10 w-10 rounded-2xl bg-white/5 soft-ring flex items-center justify-center">
                    <Icon size={18} className="text-cyan-200" />
                  </div>
                  <div className="text-xs text-white/55">Track</div>
                </div>

                <div className="mt-4 text-base font-semibold">{t}</div>
                <div className="mt-2 text-sm text-white/65">
                  Prototype + demo + impact. Keep it simple and strong.
                </div>

                <div className="mt-5 h-[1px] w-full bg-white/10" />
                <div className="mt-4 text-xs text-white/55">
                  Suggestion: define problem in 1 line.
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
    