import { useEffect, useState } from "react";
import { eventData } from "../data/event.js";
import { gsap } from "../lib/gsap";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Tracks", href: "#tracks" },
    { label: "Gallery", href: "#gallery" },
    { label: "Sponsors", href: "#sponsors" },
    { label: "Judges", href: "#people" },
    { label: "Schedule", href: "#schedule" },
    { label: "FAQ", href: "#faq" },
  ];

  function smoothTo(hash) {
    gsap.to(window, {
      duration: 1.05,
      ease: "power3.out",
      scrollTo: { y: hash, offsetY: 90 },
    });
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className={[
            "mt-4 mb-3 flex items-center justify-between rounded-2xl px-4 py-3 transition-all",
            scrolled ? "glass shadow-glow" : "bg-transparent",
          ].join(" ")}
        >
          <button
            onClick={() => smoothTo("#")}
            className="flex items-center gap-3 text-left"
          >
            <div className="h-9 w-9 rounded-xl bg-white/10 neon-border flex items-center justify-center">
              <span className="text-sm font-semibold text-cyan-200">H</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{eventData.name}</div>
              <div className="text-xs text-white/60">{eventData.club}</div>
            </div>
          </button>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((n) => (
              <button
                key={n.href}
                onClick={() => smoothTo(n.href)}
                className="text-sm text-white/70 hover:text-white transition"
              >
                {n.label}
              </button>
            ))}
          </nav>

          <a
            data-cursor="pointer"
            href={eventData.registerLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-white text-black px-4 py-2 text-sm font-semibold hover:opacity-90 transition"
          >
            Register
          </a>
        </div>
      </div>
    </header>
  );
}
