"use client";

import { useState } from "react";
import { adProjects, type Project } from "@/data/projects";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import VideoModal from "./VideoModal";

export default function Ads() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="ads" className="pb-[110px] max-md:pb-20">
      <div className="wrap">
        <Reveal className="mb-10 max-w-[60ch]">
          <span className="eyebrow">Video Ads</span>
          <h2 className="mt-[18px] font-[family-name:var(--font-display)] text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.025em]">
            Ads made to sell the product.
          </h2>
          <p className="mt-[18px] text-[17px] text-[var(--color-muted)]">
            Five products, five different styles. We test more than one, so you
            see what your buyers react to.
          </p>
        </Reveal>

        <div
          role="group"
          aria-label="Video ads"
          className="grid grid-cols-5 gap-4 max-lg:-mx-[22px] max-lg:auto-cols-[minmax(220px,62vw)] max-lg:grid-flow-col max-lg:grid-cols-none max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-[22px] max-lg:overflow-x-auto max-lg:px-[22px] max-lg:py-2 md:max-lg:auto-cols-[240px]"
        >
          {adProjects.map((p, i) => (
            <div key={p.id} className="snap-start">
              <ProjectCard project={p} index={i} onPlay={setActive} />
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-10 inline-block rounded-[2px] bg-[var(--color-accent)] px-[30px] py-[15px] text-center font-[family-name:var(--font-display)] text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,68,51,0.5)] max-md:block"
        >
          Get videos like these
        </a>
      </div>

      <VideoModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
