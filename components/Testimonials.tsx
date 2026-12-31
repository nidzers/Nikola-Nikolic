"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { videoTestimonials, type VideoTestimonial } from "@/data/projects";
import Reveal from "./Reveal";
import VideoModal from "./VideoModal";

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
      aria-label={`Play video: ${video.title}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group flex w-full snap-start cursor-pointer flex-col justify-start overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-card)] text-left transition-colors duration-300 hover:border-[var(--color-accent)]"
    >
      <div
        className="relative flex w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#1c1c1c,#0f0f0f)]"
        style={{ aspectRatio: "9 / 16" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={video.thumbnail}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,12,0.75),transparent_50%)]" />
        <div className="absolute z-[3] flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[rgba(255,68,51,0.92)] transition-transform duration-300 group-hover:scale-110">
          <Play size={18} className="fill-white text-white" />
        </div>
        <div className="absolute inset-x-0 bottom-0 z-[2] p-5">
          <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
            Client Testimonial
          </div>
          <div className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            {video.title}
          </div>
        </div>
      </div>
      <div className="p-5">
        <p className="font-[family-name:var(--font-display)] text-[19px] font-medium leading-[1.35]">
          &ldquo;{video.quote}&rdquo;
        </p>
        {video.role && (
          <p className="mt-3 text-sm text-[var(--color-muted)]">{video.role}</p>
        )}
      </div>
    </motion.button>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState<VideoTestimonial | null>(null);

  return (
    <section id="clients" className="py-[110px] max-md:py-20">
      <div className="wrap">
        <Reveal className="mb-14 max-w-[60ch]">
          <span className="eyebrow">Client Impact</span>
          <h2 className="mt-[18px] font-[family-name:var(--font-display)] text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.025em]">
            Don&apos;t take my word for it. Hear theirs.
          </h2>
        </Reveal>

        <div role="group"
          aria-label="Client testimonials"
          className="grid grid-cols-3 gap-6 max-md:-mx-[22px] max-md:snap-x max-md:snap-mandatory max-md:auto-cols-[72vw] max-md:grid-flow-col max-md:grid-cols-none max-md:gap-4 max-md:scroll-px-[22px] max-md:overflow-x-auto max-md:px-[22px] max-md:py-2">
          {videoTestimonials.map((v, i) => (
            <TestimonialCard key={v.id} video={v} index={i} onPlay={setActive} />
          ))}
        </div>
      </div>

      <VideoModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
