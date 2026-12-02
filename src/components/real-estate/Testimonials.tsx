"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const testimonials = [
  {
    quote:
      "Meridian understood exactly what we were looking for before we could articulate it ourselves. The entire process felt private, composed, and impeccably handled.",
    name: "Alexandra & James Whitmore",
    role: "Acquired in Malibu",
    image:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Their discretion and market knowledge are unmatched. We sold above asking within weeks, with a level of care that made a complex transaction feel effortless.",
    name: "Robert Chen",
    role: "Sold in Manhattan",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "From the first private viewing to closing, every detail was orchestrated beautifully. Meridian is not a brokerage — it is a true advisory partner.",
    name: "Sophia Laurent",
    role: "Investor, Palm Beach",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const t = testimonials[index];

  return (
    <section className="bg-surface-elevated py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow mb-4">Client Voices</p>
          <div
            className="relative min-h-[280px] sm:min-h-[240px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Quote className="mx-auto mb-6 h-8 w-8 text-gold/70" aria-hidden="true" />
            <blockquote className="font-serif text-2xl leading-relaxed text-foreground sm:text-3xl lg:text-[2.1rem]">
              “{t.quote}”
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gold/30">
                <Image src={t.image} alt={t.name} fill sizes="48px" className="object-cover" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button type="button" onClick={prev} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold" aria-label="Previous testimonial">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2 px-2" aria-label="Testimonial position">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-gold" : "w-1.5 bg-foreground/25 hover:bg-gold/60"}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-pressed={i === index}
                />
              ))}
            </div>
            <button type="button" onClick={next} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold" aria-label="Next testimonial">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

