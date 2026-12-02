"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme/ThemeToggle";

const navItems = [
  { href: "#listings", label: "Listings" },
  { href: "#experience", label: "The Experience" },
  { href: "#advisors", label: "Advisors" },
  { href: "#neighborhoods", label: "Neighborhoods" },
  { href: "#consultation", label: "Private Consultation" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border/80 bg-background/88 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="container-luxe flex h-20 items-center justify-between gap-4">
          <Link href="#" className="group inline-flex items-center gap-3" aria-label="Meridian Estates home">
            <span className="grid h-10 w-10 place-items-center rounded-[2px] border border-gold/50 text-gold transition-colors group-hover:bg-gold/10">
              <span className="font-serif text-xl leading-none">M</span>
            </span>
            <span className="hidden sm:block">
              <span className="block font-serif text-xl tracking-wide text-foreground">Meridian</span>
              <span className="block text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Estates</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-[13px] font-medium tracking-wide text-foreground/85 transition-colors hover:text-gold"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a href="#consultation" className="btn-outline-luxe hidden min-h-[42px] px-4 py-2 text-xs md:inline-flex">
              Speak to an Advisor
            </a>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/96 backdrop-blur-xl transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="container-luxe flex h-full flex-col justify-center gap-2 pt-20">
          <p className="eyebrow mb-4">Navigation</p>
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between border-b border-border/70 py-4 font-serif text-3xl text-foreground transition-colors hover:text-gold"
              style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
            >
              <span>{item.label}</span>
              <span className="text-sm text-gold opacity-0 transition-opacity group-hover:opacity-100">↗</span>
            </a>
          ))}
          <a href="#consultation" onClick={() => setOpen(false)} className="btn-gold mt-8 w-full sm:w-auto">
            Book a Private Consultation
          </a>
        </nav>
      </div>
    </>
  );
}

