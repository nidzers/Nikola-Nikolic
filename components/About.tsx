import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="story" className="py-[110px] max-md:py-20">
      <div className="wrap">
        <div className="grid grid-cols-2 items-center gap-20 max-lg:grid-cols-1 max-lg:gap-12">
          <Reveal className="relative flex aspect-[4/5] items-end overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[linear-gradient(160deg,#191919,#0d0d0d)] p-[30px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/nikola.png"
              alt="Nikola Nikolić, Founder of Nik Content"
              className="absolute inset-0 h-full w-full object-cover object-[55%_center]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,12,12,0.85)_2%,transparent_30%,transparent_72%,rgba(12,12,12,0.7))]" />
            <div className="absolute inset-x-[30px] top-[30px] z-[2] font-[family-name:var(--font-display)] text-[22px] font-medium leading-[1.35] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
              Attention is easy.{" "}
              <span className="text-[var(--color-accent)]">
                Attention that converts is the work.
              </span>
            </div>
            <div className="relative z-[2]">
              <div className="font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
                Founder — Nik Content
              </div>
              <div className="font-[family-name:var(--font-display)] text-[30px] font-bold tracking-[-0.02em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                Nikola Nikolić
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">The Story</span>
            <h2 className="my-6 font-[family-name:var(--font-display)] text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.1] tracking-[-0.025em]">
              I build content that moves numbers, not just likes.
            </h2>
            <p className="mb-[18px] text-[17px] text-[var(--color-muted)]">
              Most content stops at &quot;it looks good.&quot; That&apos;s where
              the growth leaks. A clean post that nobody acts on does nothing for
              your business.
            </p>
            <p className="mb-[18px] text-[17px] text-[var(--color-muted)]">
              I started Nik Content to close that gap. Every piece is a decision
              tied to attention, and every bit of attention is tied to a goal.
              Research first, hooks second, distribution built in from the start.
            </p>
            <p className="mb-[18px] text-[17px] text-[var(--color-muted)]">
              You get the full pipeline under one roof: strategy, scripting,
              production, and distribution. No handoffs, no diluted vision, no
              wasted budget.
            </p>
            <div className="mt-7 font-[family-name:var(--font-display)] font-semibold text-[var(--color-text)]">
              — Nikola Nikolić, Founder of Nik Content
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
