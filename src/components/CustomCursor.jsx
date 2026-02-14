import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";


export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const moveDot = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3.out" });
    const moveDotY = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3.out" });
    const moveRing = gsap.quickTo(ring.current, "x", { duration: 0.22, ease: "power3.out" });
    const moveRingY = gsap.quickTo(ring.current, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e) => {
      moveDot(e.clientX);
      moveDotY(e.clientY);
      moveRing(e.clientX);
      moveRingY(e.clientY);
    };

    const onDown = () => {
      gsap.to(ring.current, { scale: 0.85, duration: 0.15 });
    };
    const onUp = () => {
      gsap.to(ring.current, { scale: 1, duration: 0.15 });
    };

    const onEnterInteractive = () => {
      gsap.to(ring.current, { scale: 1.25, duration: 0.18 });
      gsap.to(dot.current, { scale: 0.75, duration: 0.18 });
    };
    const onLeaveInteractive = () => {
      gsap.to(ring.current, { scale: 1, duration: 0.18 });
      gsap.to(dot.current, { scale: 1, duration: 0.18 });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    const interactive = document.querySelectorAll("a, button, [data-cursor='pointer']");
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", onEnterInteractive);
      el.addEventListener("mouseleave", onLeaveInteractive);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      interactive.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className="fixed left-0 top-0 z-[9999] hidden md:block pointer-events-none"
        style={{
          width: 34,
          height: 34,
          borderRadius: 9999,
          transform: "translate(-50%, -50%)",
          border: "1px solid rgba(255,255,255,0.20)",
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(8px)",
        }}
      />
      <div
        ref={dot}
        className="fixed left-0 top-0 z-[9999] hidden md:block pointer-events-none"
        style={{
          width: 6,
          height: 6,
          borderRadius: 9999,
          transform: "translate(-50%, -50%)",
          background: "rgba(80,200,255,0.95)",
          boxShadow: "0 0 18px rgba(80,200,255,0.35)",
        }}
      />
    </>
  );
}
