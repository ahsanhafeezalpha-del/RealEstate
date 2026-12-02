"use client";

import { useEffect, useState } from "react";
import { Reveal, useInView } from "./Reveal";

const stats = [
  { value: 2, suffix: "B+", prefix: "$", label: "In Sales Represented" },
  { value: 500, suffix: "+", prefix: "", label: "Luxury Homes Sold" },
  { value: 18, suffix: "", prefix: "", label: "Global Markets Served" },
  { value: 98, suffix: "%", prefix: "", label: "Client Satisfaction" },
];

function Counter({ value, prefix, suffix, start }: { value: number; prefix: string; suffix: string; start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }
    const duration = 1600;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return (
    <span>
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });

  return (
    <section id="trust" className="border-y border-border bg-surface/60">
      <div ref={ref} className="container-luxe grid grid-cols-2 gap-y-10 py-12 md:grid-cols-4 md:py-14">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 90} className="px-2 text-center md:px-6">
            <p className="font-serif text-4xl leading-none text-foreground sm:text-5xl">
              <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} start={inView} />
            </p>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

