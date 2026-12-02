"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

export default function SignatureCollection() {
  return (
    <section className="overflow-hidden bg-surface-elevated py-20 sm:py-28">
      <div className="container-luxe">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4]">
                <Image
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80"
                  alt="The Meridian Residence interior with natural light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-3 border border-border bg-background p-4 shadow-luxe-soft sm:-bottom-8 sm:-right-6 sm:p-6">
                <p className="font-serif text-3xl text-gold sm:text-4xl">01</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Signature Collection</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <p className="eyebrow mb-4">The Signature Collection</p>
            <h2 className="section-heading text-balance">
              A residence <span className="italic text-gold">defined by light.</span>
            </h2>
            <div className="mt-6 h-px w-16 bg-gold/70" />
            <p className="section-copy mt-6">
              The Meridian Residence is an architectural study in restraint and warmth. Floor-to-ceiling glass, hand-finished stone, and curated landscapes create a sanctuary where every detail is intentional.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-border py-6">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Location</dt>
                <dd className="mt-1 font-serif text-2xl">Beverly Hills</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Offering</dt>
                <dd className="mt-1 font-serif text-2xl">$24.5M</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Interior</dt>
                <dd className="mt-1 font-serif text-2xl">11,400 Sq Ft</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Estate</dt>
                <dd className="mt-1 font-serif text-2xl">1.2 Acres</dd>
              </div>
            </dl>
            <a href="#consultation" className="btn-gold mt-8">
              Arrange a Private Viewing
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

