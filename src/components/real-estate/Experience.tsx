"use client";

import { Compass, KeyRound, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const pillars = [
  {
    icon: Compass,
    title: "Curated Access",
    copy: "Off-market opportunities and private listings, sourced through a trusted global network and presented with discretion.",
  },
  {
    icon: ShieldCheck,
    title: "Advisory, Not Sales",
    copy: "Measured guidance at every decision point, from valuation and negotiation to closing, with your interests at the center.",
  },
  {
    icon: KeyRound,
    title: "A Seamless Arrival",
    copy: "From first viewing to final signature, we orchestrate every detail so your transition feels effortless and considered.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">The Experience</p>
          <h2 className="section-heading text-balance">
            An approach as refined as <span className="italic text-gold">the homes we represent.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={i * 120} className="border-t border-border pt-8">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-foreground">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{pillar.copy}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

