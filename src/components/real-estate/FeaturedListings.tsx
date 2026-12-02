"use client";

import Image from "next/image";
import { ArrowUpRight, Bath, BedDouble, Maximize } from "lucide-react";
import { Reveal } from "./Reveal";

const listings = [
  {
    name: "The Glass Pavilion",
    location: "Malibu, California",
    price: "$12,800,000",
    beds: 5,
    baths: 6,
    sqft: "7,200",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
    tag: "Oceanfront",
  },
  {
    name: "Villa Seraphine",
    location: "Palm Beach, Florida",
    price: "$9,450,000",
    beds: 6,
    baths: 7,
    sqft: "8,100",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80",
    tag: "Private Estate",
  },
  {
    name: "The Ashford Penthouse",
    location: "Manhattan, New York",
    price: "$18,200,000",
    beds: 4,
    baths: 5,
    sqft: "5,600",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    tag: "Sky Residence",
  },
];

export default function FeaturedListings() {
  return (
    <section id="listings" className="py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Featured Residences</p>
            <h2 className="section-heading text-balance">
              Curated for those who <span className="italic text-gold">recognize rarity.</span>
            </h2>
          </div>
          <a
            href="#consultation"
            className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-foreground transition-colors hover:text-gold"
          >
            Request Private Portfolio
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {listings.map((listing, i) => (
            <Reveal key={listing.name} delay={i * 120}>
              <article className="group relative overflow-hidden border border-border bg-surface transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe">
                <div className="relative aspect-[4/4.8] overflow-hidden">
                  <Image
                    src={listing.image}
                    alt={`${listing.name} in ${listing.location}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/10" />
                  <span className="absolute left-4 top-4 border border-white/30 bg-black/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                    {listing.tag}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">{listing.location}</p>
                    <h3 className="mt-1 font-serif text-3xl leading-tight">{listing.name}</h3>
                  </div>
                </div>
                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-serif text-2xl text-foreground">{listing.price}</p>
                    <span className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><BedDouble className="h-4 w-4 text-gold" />{listing.beds} Beds</span>
                    <span className="inline-flex items-center gap-1.5"><Bath className="h-4 w-4 text-gold" />{listing.baths} Baths</span>
                    <span className="inline-flex items-center gap-1.5"><Maximize className="h-4 w-4 text-gold" />{listing.sqft} Sq Ft</span>
                  </div>
                  <a href="#consultation" className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-foreground transition-colors hover:text-gold">
                    View Residence
                    <ArrowUpRight className="h-4 w-4" />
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

