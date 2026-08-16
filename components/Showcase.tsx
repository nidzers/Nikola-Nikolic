"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  shortFormProjects,
  longFormProjects,
  type Project,
} from "@/data/projects";
import Reveal from "./Reveal";

type Tab = "short" | "long";

function ProjectCard({
  project,
  index,
  onPlay,
}: {
  project: Project;
  index: number;
  onPlay: (p: Project) => void;
}) {
  const isShort = project.tag.includes("Short");
  return (
    <motion.button
      type="button"
      onClick={() => project.id && onPlay(project)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: project.id ? -6 : 0 }}
      className={cn(
        "group block w-full overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-card)] text-left transition-colors duration-300",
        project.id
          ? "cursor-pointer hover:border-[var(--color-accent)]"
          : "cursor-default"
      )}
    >
      <div
        className="relative flex items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#1c1c1c,#0f0f0f)]"
        style={{ aspectRatio: isShort ? "9 / 16" : "16 / 9" }}
      >
        {project.thumbnail ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.thumbnail}
              alt={project.title}
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.dataset.fallback) {
                  img.dataset.fallback = "1";
                  img.src = `https://img.youtube.com/vi/${project.id}/hqdefault.jpg`;
                }
              }}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
                isShort && "object-center"
              )}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,12,0.65),transparent_55%)]" />
            <div className="absolute z-[2] flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[rgba(255,68,51,0.92)] transition-transform duration-300 group-hover:scale-110">
              <Play size={18} className="fill-white text-white" />
            </div>
          </>
        ) : (
          <span className="font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-[0.15em] text-[var(--color-muted)]">
            Coming soon
          </span>
        )}
      </div>

      <div className="px-[22px] py-5">
        <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
          {project.tag}
        </span>
        <h3 className="my-2 line-clamp-2 min-h-[2.6em] font-[family-name:var(--font-display)] text-lg font-semibold leading-tight">
          {project.title}
        </h3>
        <div className="flex gap-5">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <div className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight">
                {m.value}
              </div>
              <div className="text-xs text-[var(--color-muted)]">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

function VideoModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  // Close on Escape, lock body scroll while open
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const isShort = project?.tag.includes("Short");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(12,12,12,0.88)] p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full"
            style={{ maxWidth: isShort ? "420px" : "960px" }}
          >
            {/* Header row with title + close */}
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
                  {project.tag}
                </div>
                <div className="truncate font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-text)]">
                  {project.title}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Player */}
            <div
              className="relative overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-black"
              style={{ aspectRatio: isShort ? "9 / 16" : "16 / 9" }}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${project.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <div className="mt-3 text-center">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted)] underline transition-colors hover:text-[var(--color-accent)]"
              >
                Not loading? Watch on YouTube ↗
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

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
            Content built to grow, not just to fill the feed.
          </h2>
          <p className="mt-[18px] text-[17px] text-[var(--color-muted)]">
            Every piece below was built around a real goal. Switch
            between short-form funnels and long-form authority builds.
          </p>
        </Reveal>

        <div className="mb-10 flex gap-[10px]">
          <button
            onClick={() => setTab("short")}
            className={cn(
              "rounded-[2px] border border-[var(--color-border)] px-5 py-[11px] font-[family-name:var(--font-display)] text-sm font-semibold transition-all",
              tab === "short"
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                : "text-[var(--color-muted)]"
            )}
          >
            Short-Form (9:16)
          </button>
          <button
            onClick={() => setTab("long")}
            className={cn(
              "rounded-[2px] border border-[var(--color-border)] px-5 py-[11px] font-[family-name:var(--font-display)] text-sm font-semibold transition-all",
              tab === "long"
                ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                : "text-[var(--color-muted)]"
            )}
          >
            Long-Form (16:9)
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
              "grid gap-6",
              tab === "short"
                ? "grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-2"
                : "grid-cols-2 max-md:grid-cols-1"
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
