"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { stats, type Stat } from "@/data/projects";
import Reveal from "./Reveal";

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = stat.value / 45;
    let frame: number;
    const tick = () => {
      current += step;
      if (current >= stat.value) {
        setValue(stat.value);
      } else {
        setValue(Math.floor(current));
        frame = requestAnimationFrame(tick);
      }
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [inView, stat.value]);

  return (
    <div
      ref={ref}
      className="border-r border-[var(--color-border)] px-8 py-[46px] last:border-r-0 max-md:[&:nth-child(2)]:border-r-0"
    >
      <div className="font-[family-name:var(--font-display)] text-[clamp(38px,5vw,58px)] font-bold leading-none tracking-[-0.03em] text-[var(--color-accent)]">
        {value}
        {stat.suffix}
      </div>
      <div className="mt-3 text-[15px] text-[var(--color-muted)]">
        {stat.label}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="pb-[110px] pt-0 max-md:pb-20">
      <div className="wrap">
        <Reveal className="grid grid-cols-4 overflow-hidden rounded-[6px] border border-[var(--color-border)] max-md:grid-cols-2">
          {stats.map((s) => (
            <Counter key={s.label} stat={s} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
