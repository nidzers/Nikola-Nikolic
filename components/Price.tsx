import Reveal from "./Reveal";

export default function Price() {
  return (
    <section id="price" className="pb-[110px] max-md:pb-20">
      <div className="wrap">
        <Reveal className="grid grid-cols-2 items-center gap-16 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-[60px] max-lg:grid-cols-1 max-lg:gap-8 max-lg:p-10 max-md:p-7">
          <div>
            <span className="eyebrow">Price</span>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(38px,5.4vw,68px)] font-bold leading-[1.04] tracking-[-0.03em]">
              From <span className="text-[var(--color-accent)]">€1,500</span>{" "}
              <span className="whitespace-nowrap">a month</span>
            </h2>
          </div>
          <div>
            <p className="text-[17px] text-[var(--color-muted)]">
              We start with one video and the part that will help you most. We
              agree on exactly what you get before we begin. Ad spend is separate.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-block rounded-[2px] bg-[var(--color-accent)] px-[30px] py-[15px] text-center font-[family-name:var(--font-display)] text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,68,51,0.5)]"
            >
              Book a 15-minute call
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
