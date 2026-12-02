"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }
    void video.play().catch(() => {});
  }, [reduceMotion]);

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0d0d0d]">
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover motion-safe:animate-[hero-zoom_24s_ease-out_forwards]"
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/banner.png"
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/20" />
      </div>

      <div className="container-luxe relative z-10 pb-20 pt-32 sm:pb-24 lg:pb-28">
        <p className="eyebrow mb-5 animate-fade-up text-gold [animation-delay:100ms]">Private Real Estate Advisory</p>
        <h1 className="max-w-4xl font-serif text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.94] tracking-tight text-[#F5F0E8] animate-fade-up [animation-delay:220ms]">
          <span className="block">Where Exceptional</span>
          <span className="block italic text-gold-soft">Living Begins</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E7DDD0]/90 sm:text-lg animate-fade-up [animation-delay:360ms]">
          A curated portfolio of distinguished residences, guided by discreet advisors for those who expect more than a listing.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center animate-fade-up [animation-delay:500ms]">
          <a href="#listings" className="btn-gold min-w-[190px]">
            Explore Listings
          </a>
          <a
            href="#consultation"
            className="btn-outline-luxe min-w-[190px] border-[#F5F0E8]/40 text-[#F5F0E8] hover:border-gold hover:text-gold"
          >
            Speak to an Advisor
          </a>
        </div>
      </div>

      <a
        href="#trust"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#F5F0E8]/70 transition-colors hover:text-gold sm:flex"
        aria-label="Scroll to content"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-scroll-pulse" aria-hidden="true" />
      </a>

      <style jsx>{`
        @keyframes hero-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.045); }
        }
      `}</style>
    </section>
  );
}

