"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  index,
  onPlay,
}: {
  project: Project;
  index: number;
  onPlay: (p: Project) => void;
}) {
  const video = useRef<HTMLVideoElement>(null);

  // Silent loop, only while the card is on screen
  useEffect(() => {
    const v = video.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = project.clip!;
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [project.clip]);

  return (
    <motion.button
      type="button"
      onClick={() => onPlay(project)}
      aria-label={`Play video: ${project.title}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className="group block w-full overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-card)] text-left transition-colors duration-300 cursor-pointer hover:border-[var(--color-accent)]"
    >
      <div
        className="relative flex items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#1c1c1c,#0f0f0f)]"
        style={{ aspectRatio: project.tall ? "9 / 16" : "16 / 9" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.thumbnail}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {project.clip && (
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,12,0.65),transparent_55%)]" />
        <div className="absolute z-[2] flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[rgba(255,68,51,0.92)] transition-transform duration-300 group-hover:scale-110">
          <Play size={18} className="fill-white text-white" />
        </div>
      </div>

      <div className="px-[22px] py-5 max-md:px-4 max-md:py-4">
        <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
          {project.tag}
        </span>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-tight">
          {project.title}
        </h3>
      </div>
    </motion.button>
  );
}

