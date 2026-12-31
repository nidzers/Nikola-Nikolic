import Reveal from "./Reveal";
import HeroVideo from "./HeroVideo";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-[70px] pt-[120px] max-md:min-h-0 max-md:pb-[70px] max-md:pt-[130px]">
      {/* Glow + grid background (no video yet — add showreel later) */}
      <div className="pointer-events-none absolute left-1/2 top-[-10%] z-[1] h-[600px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,68,51,0.14),transparent_66%)] blur-[20px]" />
      <div className="hero-grid-bg pointer-events-none absolute inset-0 z-0 opacity-35" />

      <div className="wrap relative z-[2] grid w-full grid-cols-[1.5fr_1fr] items-center gap-16 max-lg:grid-cols-1 max-lg:gap-12">
        <div>
        <Reveal>
          <span className="eyebrow">Marketing for offer owners</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-[26px] max-w-[18ch] font-[family-name:var(--font-display)] text-[clamp(40px,5.6vw,74px)] font-bold leading-[1.02] tracking-[-0.03em]">
            You have a good offer. Let&apos;s get more people to{" "}
            <span className="whitespace-nowrap text-[var(--color-accent)]">buy it.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="my-7 max-w-[60ch] text-[clamp(16px,1.6vw,19px)] text-[var(--color-muted)]">
            I make your videos and ads, build your page and set up the follow-up.
            You focus on your clients.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#contact"
              className="rounded-[2px] bg-[var(--color-accent)] px-[30px] py-[15px] text-center font-[family-name:var(--font-display)] text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,68,51,0.5)]"
            >
              Book a free call
            </a>
            <a
              href="#work"
              className="rounded-[2px] border border-[var(--color-border)] px-[30px] py-[15px] text-center font-[family-name:var(--font-display)] text-[15px] font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              See the work
            </a>
          </div>
          <p className="mt-5 text-[15px] text-[var(--color-muted)]">
            15 minutes. Working together starts at €1,500 a month.
          </p>
          <figure className="mt-9 flex max-w-[52ch] items-center gap-4 border-t border-[var(--color-border)] pt-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/stills/scott-face.webp"
              alt=""
              className="h-[60px] w-[60px] flex-none rounded-full object-cover"
            />
            <div>
              <blockquote className="font-[family-name:var(--font-display)] text-[17px] font-medium leading-[1.4]">
                &ldquo;Very talented and very good, and I recommend them without
                reservation.&rdquo;
              </blockquote>
              <figcaption className="mt-1 text-sm text-[var(--color-muted)]">
                Scott Nathan, Host of the Bad Decisions Podcast
              </figcaption>
            </div>
          </figure>
        </Reveal>
        </div>

        <Reveal delay={0.15} className="mx-auto w-full max-w-[340px]">
          <HeroVideo />
        </Reveal>
      </div>
    </section>
  );
}
