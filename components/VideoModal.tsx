"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";

export default function VideoModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Close on Escape, lock scroll, move focus in and give it back after
  useEffect(() => {
    if (!project) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(12,12,12,0.88)] p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full"
            style={{
              maxWidth: project.tall
                ? "min(420px, calc((100dvh - 150px) * 9 / 16))"
                : "min(960px, calc((100dvh - 150px) * 16 / 9))",
            }}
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
                ref={closeRef}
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
              style={{ aspectRatio: project.tall ? "9 / 16" : "16 / 9" }}
            >
              {project.file ? (
                <video
                  src={project.file}
                  poster={project.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.youtube}?autoplay=1&rel=0&playsinline=1`}
                  title={project.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              )}
            </div>
            {project.youtube && (
            <div className="mt-3 text-center">
              <a
                href={`https://youtu.be/${project.youtube}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted)] underline transition-colors hover:text-[var(--color-accent)]"
              >
                Not loading? Watch on YouTube ↗
              </a>
            </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

