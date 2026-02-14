import { eventData } from "../data/event.js";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
      <div className="rounded-3xl glass p-6 soft-ring">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-lg font-semibold">{eventData.name}</div>
            <div className="mt-1 text-sm text-white/60">{eventData.club}</div>
            <div className="mt-4 text-sm text-white/70">
              {eventData.date} • {eventData.venue}
            </div>
          </div>

          <div className="grid gap-3">
            <div className="text-sm font-semibold">Contacts</div>
            <div className="space-y-2 text-sm text-white/70">
              {eventData.contacts.map((c) => (
                <div key={c.phone} className="flex items-center justify-between gap-4">
                  <span>{c.name}</span>
                  <span className="text-white/60">{c.phone}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            <div className="text-sm font-semibold">Links</div>
            <div className="flex flex-col gap-2 text-sm">
              <a className="text-white/70 hover:text-white transition" href="#about">About</a>
              <a className="text-white/70 hover:text-white transition" href="#tracks">Tracks</a>
              <a className="text-white/70 hover:text-white transition" href="#schedule">Schedule</a>
              <a
                className="text-white/70 hover:text-white transition"
                href={eventData.registerLink}
                target="_blank"
                rel="noreferrer"
              >
                Register
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 text-xs text-white/50">
          © {new Date().getFullYear()} {eventData.club}. Built with love & caffeine.
        </div>
      </div>
    </footer>
  );
}
