"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { videoTestimonials, type VideoTestimonial } from "@/data/projects";
import Reveal from "./Reveal";

function VideoModal({
  video,
  onClose,
}: {
  video: VideoTestimonial | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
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
            style={{ maxWidth: "420px" }}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
                  Testimonial
                </div>
                <div className="truncate font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-text)]">
                  {video.name}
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
            <div
              className="relative overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-black"
              style={{ aspectRatio: "9 / 16" }}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={video.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <div className="mt-3 text-center">
              <a
                href={video.href}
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

function TestimonialCard({
  video,
  index,
  onPlay,
}: {
  video: VideoTestimonial;
  index: number;
  onPlay: (v: VideoTestimonial) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onPlay(video)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group block w-full cursor-pointer overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-card)] text-left transition-colors duration-300 hover:border-[var(--color-accent)]"
    >
      <div
        className="relative flex items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#1c1c1c,#0f0f0f)]"
        style={{ aspectRatio: "9 / 16" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={video.thumbnail}
          alt={video.name}
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallback) {
              img.dataset.fallback = "1";
              img.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
            }
          }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,12,0.75),transparent_50%)]" />
        <div className="absolute z-[2] flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[rgba(255,68,51,0.92)] transition-transform duration-300 group-hover:scale-110">
          <Play size={18} className="fill-white text-white" />
        </div>
        <div className="absolute inset-x-0 bottom-0 z-[2] p-5">
          <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
            Client Testimonial
          </div>
          <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            {video.name}
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState<VideoTestimonial | null>(null);

  return (
    <section className="py-[110px] max-md:py-20">
      <div className="wrap">
        <Reveal className="mb-14 max-w-[60ch]">
          <span className="eyebrow">Client Impact</span>
          <h2 className="mt-[18px] font-[family-name:var(--font-display)] text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.025em]">
            Don&apos;t take my word for it. Hear theirs.
          </h2>
        </Reveal>

        <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">
          {videoTestimonials.map((v, i) => (
            <TestimonialCard key={v.id} video={v} index={i} onPlay={setActive} />
          ))}
        </div>
      </div>

      <VideoModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}
