import { useLayoutEffect, useRef } from "react";
import Section from "./Section.jsx";
import { gsap, ScrollTrigger } from "../lib/gsap";

const cards = [
  {
    kicker: "Clarity",
    title: "Tracks that make sense",
    desc: "Pick a theme, define a problem, ship a demo.",
  },
  {
    kicker: "Execution",
    title: "Mentorship checkpoints",
    desc: "You’ll never get stuck — mentors help you move fast.",
  },
  {
    kicker: "Presentation",
    title: "Pitch like a product",
    desc: "Problem → Solution → Demo → Impact. Simple wins.",
  },
  {
    kicker: "Recognition",
    title: "Awards + bragging rights",
    desc: "Winning is great. Building a portfolio is better.",
  },
];

export default function Showcase() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const track = el.querySelector(".show-track");
    const wrap = el.querySelector(".show-wrap");
    if (!track || !wrap) return;

    const ctx = gsap.context(() => {
      const calc = () => track.scrollWidth - wrap.clientWidth;

      const tween = gsap.to(track, {
        x: () => -calc(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${Math.max(calc(), 1)}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      ScrollTrigger.refresh();
      return () => tween.kill();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <Section
        id="showcase"
        eyebrow="Experience"
        title="Scroll. Feel the story."
        subtitle="Pinned scrollytelling (award-site style) — clean, not overdone."
      >
        <div className="show-wrap rounded-3xl glass p-5 soft-ring overflow-hidden">
          <div className="show-track flex gap-4">
            {cards.map((c) => (
              <div
                key={c.title}
                className="min-w-[86%] sm:min-w-[56%] lg:min-w-[40%] rounded-3xl bg-white/5 soft-ring p-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 soft-ring">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
                  {c.kicker}
                </div>
                <div className="mt-4 text-2xl font-semibold">{c.title}</div>
                <div className="mt-2 text-sm text-white/70">{c.desc}</div>

                <div className="mt-6 h-1 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-400/80 via-purple-400/70 to-emerald-400/70 opacity-70" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
