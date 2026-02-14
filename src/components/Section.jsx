export default function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <div className="mb-8">
        {eyebrow ? (
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-white/80 soft-ring">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/90" />
            <span className="tracking-wide">{eyebrow}</span>
          </div>
        ) : null}

        <h2 className="split-title mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>

        {subtitle ? (
          <p className="mt-3 max-w-2xl text-white/70">{subtitle}</p>
        ) : null}
      </div>

      {children}
    </section>
  );
}
