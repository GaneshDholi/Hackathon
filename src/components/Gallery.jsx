import { useCallback, useEffect, useRef, useState } from "react";
import Section from "./Section.jsx";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { gsap } from "../lib/gsap";

const slides = [
  {
    title: "Build Mode",
    subtitle: "Teams shipping prototypes at speed",
    img: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Mentorship",
    subtitle: "Real guidance, real checkpoints",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Pitch + Demo",
    subtitle: "Tell a story, show the product",
    img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=70",
  },
  {
    title: "Awards",
    subtitle: "Recognition that matters",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=70",
  },
];

export default function Gallery() {
  const rootRef = useRef(null);
  const autoplay = useRef(Autoplay({ delay: 3200, stopOnInteraction: true }));
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [autoplay.current]
  );

  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  useEffect(() => {
    // subtle “award” reveal
    const el = rootRef.current;
    if (!el) return;
    gsap.fromTo(
      el.querySelectorAll(".gal-reveal"),
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 75%" },
      }
    );
  }, []);

  return (
    <div ref={rootRef}>
      <Section
        id="gallery"
        eyebrow="Highlights"
        title="A hackathon that looks & feels premium"
        subtitle="Real visuals + smooth motion. Replace images later with your own event photos."
      >
        <div className="gal-reveal rounded-3xl glass p-5 soft-ring">
          <div className="embla">
            <div className="embla__viewport" ref={emblaRef}>
              <div className="embla__container">
                {slides.map((s, i) => (
                  <div className="embla__slide" key={s.title}>
                    <div className="relative overflow-hidden rounded-3xl bg-white/5 soft-ring">
                      <img
                        src={s.img}
                        alt={s.title}
                        className="h-[320px] w-full object-cover opacity-90"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <div className="text-lg font-semibold">{s.title}</div>
                        <div className="mt-1 text-sm text-white/70">
                          {s.subtitle}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    data-cursor="pointer"
                    onClick={() => emblaApi?.scrollTo(i)}
                    className={[
                      "h-2 w-8 rounded-full transition",
                      i === selected ? "bg-white/70" : "bg-white/15 hover:bg-white/25",
                    ].join(" ")}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  data-cursor="pointer"
                  onClick={() => emblaApi?.scrollPrev()}
                  className="rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80 soft-ring hover:bg-white/10 transition"
                >
                  Prev
                </button>
                <button
                  data-cursor="pointer"
                  onClick={() => emblaApi?.scrollNext()}
                  className="rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80 soft-ring hover:bg-white/10 transition"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
