import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-[90px] pt-[190px] max-md:min-h-0 max-md:pb-[70px] max-md:pt-[130px]">
      {/* Glow + grid background (no video yet — add showreel later) */}
      <div className="pointer-events-none absolute left-1/2 top-[-10%] z-[1] h-[600px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,68,51,0.14),transparent_66%)] blur-[20px]" />
      <div className="hero-grid-bg pointer-events-none absolute inset-0 z-0 opacity-35" />

      <div className="wrap relative z-[2]">
        <Reveal>
          <span className="eyebrow">Content Marketing Studio</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-[26px] max-w-[18ch] font-[family-name:var(--font-display)] text-[clamp(42px,7vw,88px)] font-bold leading-[1.02] tracking-[-0.03em]">
            Content That Turns Attention Into{" "}
            <span className="text-[var(--color-accent)]">Real Growth.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="my-7 max-w-[60ch] text-[clamp(16px,1.6vw,19px)] text-[var(--color-muted)]">
            Nik Content builds content marketing systems for brands — from
            strategy and scripting to production and distribution. Attention that
            actually converts, not just views.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#contact"
              className="rounded-[2px] bg-[var(--color-accent)] px-[30px] py-[15px] text-center font-[family-name:var(--font-display)] text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,68,51,0.5)]"
            >
              Work With Me
            </a>
            <a
              href="#work"
              className="rounded-[2px] border border-[var(--color-border)] px-[30px] py-[15px] text-center font-[family-name:var(--font-display)] text-[15px] font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              View The Work
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
