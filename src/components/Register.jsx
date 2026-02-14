import Section from "./Section.jsx";
import { eventData } from "../data/event.js";

export default function Register() {
  return (
    <Section
      id="register"
      eyebrow="Registration"
      title="Register in 60 seconds"
      subtitle="Quick steps. Clear rules. No confusion."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl glass p-6 soft-ring">
          <div className="text-sm font-semibold">Steps</div>
          <ol className="mt-4 space-y-3 text-white/70">
            <li className="flex gap-3">
              <span className="mt-0.5 h-6 w-6 rounded-xl bg-white/10 soft-ring flex items-center justify-center text-xs">
                1
              </span>
              Fill the registration form (team details).
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 h-6 w-6 rounded-xl bg-white/10 soft-ring flex items-center justify-center text-xs">
                2
              </span>
              Confirm team size + track choice.
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 h-6 w-6 rounded-xl bg-white/10 soft-ring flex items-center justify-center text-xs">
                3
              </span>
              Wait for confirmation / instructions on email.
            </li>
          </ol>

          <a
            href={eventData.registerLink}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-95 transition"
          >
            Register Now
          </a>
        </div>

        <div className="rounded-3xl glass p-6 soft-ring">
          <div className="text-sm font-semibold">Quick Rules</div>
          <ul className="mt-4 space-y-3 text-white/70">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Bring laptops + chargers.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Work must be done during the hackathon time.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-purple-300" />
              Final demo + submission required for evaluation.
            </li>
          </ul>

          <div className="mt-6 rounded-2xl bg-white/5 p-4 soft-ring">
            <div className="text-xs text-white/60">Tip</div>
            <div className="mt-1 text-sm text-white/70">
              Keep your pitch simple: Problem → Solution → Demo → Impact.
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
