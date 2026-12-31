import { Check } from "lucide-react";
import { systemSteps } from "@/data/projects";
import Reveal from "./Reveal";

export default function Offer() {
  return (
    <section id="offer" className="py-[110px] max-md:py-20">
      <div className="wrap">
        <Reveal className="mb-12 max-w-[60ch]">
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.025em]">
            One person for your whole marketing.
          </h2>
          <p className="mt-[18px] text-[17px] text-[var(--color-muted)]">
            We start with the part that will help you most, then add the rest.
          </p>
        </Reveal>

        <div className="grid grid-cols-[1.5fr_1fr] items-start gap-14 max-lg:grid-cols-1 max-lg:gap-10">
          <ul className="border-t border-[var(--color-border)]">
            {systemSteps.map((step) => (
              <li
                key={step.title}
                className="flex gap-5 border-b border-[var(--color-border)] py-6"
              >
                <Check
                  size={22}
                  aria-hidden
                  className="mt-1 flex-none text-[var(--color-accent)]"
                />
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[22px] font-semibold tracking-[-0.01em]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[17px] text-[var(--color-muted)]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div
            id="price"
            className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-9 max-md:p-7 lg:sticky lg:top-[110px]"
          >
            <p className="font-[family-name:var(--font-display)] text-[17px] font-medium">
              From
            </p>
            <p className="font-[family-name:var(--font-display)] text-[58px] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--color-accent)]">
              €1,500
            </p>
            <p className="font-[family-name:var(--font-display)] text-[17px] font-medium">
              a month
            </p>
            <p className="mt-6 text-[17px] text-[var(--color-muted)]">
              We agree on exactly what you get before we begin. Ad spend is
              separate.
            </p>
            <a
              href="#contact"
              className="mt-7 block rounded-[2px] bg-[var(--color-accent)] px-[30px] py-[15px] text-center font-[family-name:var(--font-display)] text-[16px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              Book a free call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
