"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail, Phone } from "lucide-react";
import { Reveal } from "./Reveal";

export default function Consultation() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="consultation" className="py-20 sm:py-28">
      <div className="container-luxe">
        <div className="grid gap-12 border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-4">Private Consultation</p>
            <h2 className="section-heading text-balance">
              Begin a conversation <span className="italic text-gold">in confidence.</span>
            </h2>
            <p className="section-copy mt-5 max-w-md">
              Whether acquiring, divesting, or exploring the market, our advisors offer discreet, tailored guidance aligned to your ambitions.
            </p>
            <div className="mt-10 space-y-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-gold"><Phone className="h-4 w-4" /></span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em]">Private Line</p>
                  <p className="text-foreground">+1 (310) 555-0148</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-gold"><Mail className="h-4 w-4" /></span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em]">Advisory Desk</p>
                  <p className="text-foreground">advisory@meridianestates.com</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={120}>
            {sent ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center border border-gold/20 bg-background/60 p-8 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/40 text-gold">
                  <Check className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-serif text-3xl">Your request has been received.</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  A private advisor will reach out within one business day to arrange your consultation.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Full Name</span>
                  <input required name="name" autoComplete="name" className="w-full rounded-[2px] border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Email</span>
                  <input required type="email" name="email" autoComplete="email" className="w-full rounded-[2px] border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="you@example.com" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Phone</span>
                  <input name="phone" autoComplete="tel" className="w-full rounded-[2px] border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="+1 (555) 000-0000" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Interest</span>
                  <select name="interest" className="w-full rounded-[2px] border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold">
                    <option>Acquiring a Residence</option>
                    <option>Selling a Property</option>
                    <option>Investment Opportunities</option>
                    <option>Private Portfolio Review</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Message</span>
                  <textarea name="message" rows={4} className="w-full resize-y rounded-[2px] border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Share your preferences, timeline, or locations of interest." />
                </label>
                <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">Your information is handled with absolute discretion.</p>
                  <button type="submit" className="btn-gold w-full sm:w-auto">Book a Private Consultation</button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

