import { systemSteps } from "@/data/projects";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="system" className="py-[110px] max-md:py-20">
      <div className="wrap">
        <Reveal className="mb-14 max-w-[60ch]">
          <span className="eyebrow">The Process</span>
          <h2 className="mt-[18px] font-[family-name:var(--font-display)] text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.025em]">
            A five-step system, not a service menu.
          </h2>
          <p className="mt-[18px] text-[17px] text-[var(--color-muted)]">
            The exact framework that takes a brand from invisible to
            owning attention in its market.
          </p>
        </Reveal>

        <div className="border-t border-[var(--color-border)]">
          {systemSteps.map((step) => (
            <Reveal
              key={step.number}
              className="grid grid-cols-[90px_1fr_1.2fr] items-start gap-[30px] border-b border-[var(--color-border)] py-[38px] transition-all duration-300 hover:bg-[linear-gradient(90deg,rgba(255,68,51,0.04),transparent)] hover:pl-[14px] max-md:grid-cols-[50px_1fr]"
            >
              <div className="font-[family-name:var(--font-mono)] text-[15px] text-[var(--color-accent)]">
                {step.number}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="text-[var(--color-muted)] max-md:col-start-2">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
