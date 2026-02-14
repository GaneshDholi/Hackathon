import { useLayoutEffect, useRef } from "react";
import Section from "./Section.jsx";
import { eventData } from "../data/event.js";
import { gsap } from "../lib/gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useSplitReveal } from "../hooks/useSplitReveal.js";

gsap.registerPlugin(ScrollTrigger);

export default function Sponsors() {
    const ref = useRef(null);
    useSplitReveal(ref);
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".spon-reveal",
                { y: 12, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ref.current, start: "top 75%" },
                }
            );

            // Marquee animation
            const track = document.querySelector(".marquee-track");
            if (!track) return;

            const tween = gsap.to(track, {
                xPercent: -50,
                duration: 18,
                ease: "none",
                repeat: -1,
            });

            // Pause on hover
            const wrapper = document.querySelector(".marquee-wrap");
            const onEnter = () => tween.pause();
            const onLeave = () => tween.play();
            wrapper?.addEventListener("mouseenter", onEnter);
            wrapper?.addEventListener("mouseleave", onLeave);

            // Scroll direction influence (subtle)
            let last = window.scrollY;
            ScrollTrigger.create({
                start: 0,
                end: "max",
                onUpdate: () => {
                    const now = window.scrollY;
                    const dir = now > last ? 1 : -1;
                    tween.timeScale(dir === 1 ? 1 : -1);
                    last = now;
                },
            });

            return () => {
                wrapper?.removeEventListener("mouseenter", onEnter);
                wrapper?.removeEventListener("mouseleave", onLeave);
            };
        }, ref);

        return () => ctx.revert();
    }, []);

    const items = [...eventData.sponsors, ...eventData.sponsors]; // duplicate for seamless loop

    return (
        <div ref={ref}>
            <Section
                id="sponsors"
                eyebrow="Sponsors"
                title="Backed by builders & brands"
                subtitle="Partners who support student innovation."
            >
                <div className="spon-reveal rounded-3xl glass p-6 soft-ring">
                    <div className="marquee-wrap overflow-hidden">
                        <div className="marquee-track flex gap-4 w-[200%]">
                            <MarqueeRow items={items} />
                            <MarqueeRow items={items} />
                        </div>
                    </div>

                    <div className="mt-4 text-xs text-white/50">
                        Want to sponsor? Email us — we’ll share the deck.
                    </div>
                </div>
            </Section>
        </div>
    );
}

function MarqueeRow({ items }) {
    return (
        <div className="flex w-1/2 gap-4">
            {items.map((s, idx) => (
                <div
                    key={`${s.logoText}-${idx}`}
                    className="min-w-[180px] flex-1 rounded-2xl bg-white/5 soft-ring px-4 py-4 flex items-center justify-center"
                >
                    <div className="text-sm tracking-wide text-white/70">{s.logoText}</div>
                </div>
            ))}
        </div>
    );
}
