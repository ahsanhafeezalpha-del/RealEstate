"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

const neighborhoods = [
  {
    name: "Malibu",
    region: "California",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    note: "Oceanfront serenity",
  },
  {
    name: "Manhattan",
    region: "New York",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
    note: "Iconic skyline living",
  },
  {
    name: "Palm Beach",
    region: "Florida",
    image:
      "https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&w=1200&q=80",
    note: "Timeless coastal elegance",
  },
  {
    name: "Aspen",
    region: "Colorado",
    image:
      "https://images.unsplash.com/photo-1520984032042-162d526883e0?auto=format&fit=crop&w=1200&q=80",
    note: "Alpine refinement",
  },
];

export default function Neighborhoods() {
  return (
    <section id="neighborhoods" className="bg-surface-elevated py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Curated Locations</p>
          <h2 className="section-heading text-balance">
            In the world’s most <span className="italic text-gold">coveted addresses.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {neighborhoods.map((place, i) => (
            <Reveal key={place.name} delay={i * 100}>
              <a
                href="#consultation"
                className="group relative block aspect-[3/4] overflow-hidden border border-border"
              >
                <Image
                  src={place.image}
                  alt={`${place.name}, ${place.region}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-colors duration-500 group-hover:from-black/60" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/75">
                    <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {place.region}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl">{place.name}</h3>
                  <p className="mt-2 text-sm text-white/80 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-2">
                    {place.note}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

