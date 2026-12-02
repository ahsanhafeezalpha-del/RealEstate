"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { Reveal } from "./Reveal";

const advisors = [
  {
    name: "Eleanor Voss",
    title: "Founder & Principal Advisor",
    specialty: "Coastal Estates",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Marcus Hale",
    title: "Senior Luxury Advisor",
    specialty: "Urban Penthouses",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Isabelle Moreau",
    title: "Private Client Director",
    specialty: "International Portfolio",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Advisors() {
  return (
    <section id="advisors" className="py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">The Advisors</p>
            <h2 className="section-heading text-balance">
              Guidance from those who <span className="italic text-gold">know the market intimately.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            A discreet team of advisors committed to protecting your time, your privacy, and your vision.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {advisors.map((advisor, i) => (
            <Reveal key={advisor.name} delay={i * 120}>
              <article className="group border border-border bg-surface p-3 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe-soft">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={advisor.image}
                    alt={advisor.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale-[15%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <div className="px-2 pb-3 pt-5">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold">{advisor.specialty}</p>
                  <h3 className="mt-2 font-serif text-2xl text-foreground">{advisor.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{advisor.title}</p>
                  <a
                    href="#consultation"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-gold"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Request Introduction
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

