import { useEffect, useState } from "react";
import { eventData } from "../data/event.js";

export default function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;

      // show after some scroll, hide near very bottom
      const shouldShow = y > 300 && y < max - 600;
      setShow(shouldShow);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={[
        "fixed bottom-4 left-0 right-0 z-50 mx-auto w-[92%] md:hidden transition-all duration-300",
        show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 pointer-events-none",
      ].join(" ")}
    >
      <div className="rounded-2xl glass soft-ring px-4 py-3 flex items-center justify-between">
        <div className="leading-tight">
          <div className="text-sm font-semibold">Ready to register?</div>
          <div className="text-xs text-white/60">{eventData.date}</div>
        </div>

        <a
          data-cursor="pointer"
          href={eventData.registerLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-white text-black px-4 py-2 text-sm font-semibold"
        >
          Register
        </a>
      </div>
    </div>
  );
}
