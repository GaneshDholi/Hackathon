import { useLayoutEffect } from "react";
import SplitType from "split-type";
import { gsap } from "../lib/gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function useSplitReveal(ref, selector = ".split-title") {
  useLayoutEffect(() => {
    if (!ref?.current) return;

    const el = ref.current.querySelector(selector);
    if (!el) return;

    const split = new SplitType(el, { types: "words" });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        split.words,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.03,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
          },
        }
      );
    }, ref);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [ref, selector]);
}
