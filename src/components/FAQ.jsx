import { useState } from "react";
import Section from "./Section.jsx";
import { eventData } from "../data/event.js";

export default function FAQ() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Answers you’ll actually need"
      subtitle="If something is missing, add a question in event.js."
    >
      <div className="space-y-3">
        {eventData.faq.map((item, idx) => (
          <FAQItem key={item.q} item={item} defaultOpen={idx === 0} />
        ))}
      </div>
    </Section>
  );
}

function FAQItem({ item, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-3xl glass soft-ring overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full px-5 py-4 flex items-center justify-between text-left"
      >
        <div className="font-semibold">{item.q}</div>
        <div className="h-9 w-9 rounded-2xl bg-white/5 soft-ring flex items-center justify-center">
          <span className="text-white/70">{open ? "–" : "+"}</span>
        </div>
      </button>
      <div className={`px-5 pb-5 text-white/70 text-sm ${open ? "block" : "hidden"}`}>
        {item.a}
      </div>
    </div>
  );
}
