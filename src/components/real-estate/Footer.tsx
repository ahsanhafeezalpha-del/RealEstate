import { ArrowUpRight } from "lucide-react";

const nav = [
  { label: "Listings", href: "#listings" },
  { label: "The Experience", href: "#experience" },
  { label: "Advisors", href: "#advisors" },
  { label: "Neighborhoods", href: "#neighborhoods" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-[#121212] text-[#F5F0E8]">
      <div className="container-luxe py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[2px] border border-gold/50 font-serif text-xl text-gold">M</span>
              <div>
                <p className="font-serif text-xl tracking-wide">Meridian</p>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#F5F0E8]/60">Estates</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F5F0E8]/70">
              A private real estate advisory representing exceptional residences for discerning clients worldwide.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Navigate</p>
            <ul className="mt-4 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-[#F5F0E8]/75 transition-colors hover:text-gold">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Connect</p>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F0E8]/75">
              <li><a href="mailto:advisory@meridianestates.com" className="transition-colors hover:text-gold">advisory@meridianestates.com</a></li>
              <li><a href="tel:+13105550148" className="transition-colors hover:text-gold">+1 (310) 555-0148</a></li>
              <li><span>Beverly Hills · New York · Palm Beach</span></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Private Market Notes</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F0E8]/70">
              Receive select opportunities and market insights, curated for our private clients.
            </p>
            <form className="mt-4 flex gap-2" action="#" method="post">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="Email address"
                className="min-h-[46px] w-full rounded-[2px] border border-white/15 bg-white/5 px-4 text-sm text-[#F5F0E8] placeholder:text-[#F5F0E8]/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
              <button type="submit" className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[2px] bg-gold px-4 text-sm font-semibold text-[#151515] transition-colors hover:bg-gold-soft">
                Join <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#F5F0E8]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Meridian Estates. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-gold">Privacy</a>
            <a href="#" className="transition-colors hover:text-gold">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

