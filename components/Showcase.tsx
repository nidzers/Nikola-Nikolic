"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { shortFormProjects, longFormProjects, type Project } from "@/data/projects";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import VideoModal from "./VideoModal";

type Tab = "short" | "long";

export default function Showcase() {
  const [tab, setTab] = useState<Tab>("short");
  const [active, setActive] = useState<Project | null>(null);
  const projects = tab === "short" ? shortFormProjects : longFormProjects;

  return (
    <section id="work" className="py-[110px] max-md:py-20">
      <div className="wrap">
        <Reveal className="mb-14 max-w-[60ch]">
          <span className="eyebrow">Selected Work</span>
          <h2 className="mt-[18px] font-[family-name:var(--font-display)] text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.025em]">
            See the work.
          </h2>
        </Reveal>

        <div className="mb-10 flex gap-[10px]">
          <button
            aria-pressed={tab === "short"}
            onClick={() => setTab("short")}
            className={cn(
              "rounded-[2px] border border-[var(--color-border)] px-5 py-[11px] font-[family-name:var(--font-display)] text-sm font-semibold transition-all",
              tab === "short"
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                : "text-[var(--color-muted)]"
            )}
          >
            Short videos
          </button>
          <button
            aria-pressed={tab === "long"}
            onClick={() => setTab("long")}
            className={cn(
              "rounded-[2px] border border-[var(--color-border)] px-5 py-[11px] font-[family-name:var(--font-display)] text-sm font-semibold transition-all",
              tab === "long"
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                : "text-[var(--color-muted)]"
            )}
          >
            Long videos
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "grid gap-6 max-md:gap-3",
              tab === "short"
                ? "grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-2"
                : "grid-cols-3 max-md:grid-cols-1"
            )}
          >
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onPlay={setActive} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <VideoModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
