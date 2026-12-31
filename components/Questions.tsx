import Reveal from "./Reveal";

const QUESTIONS = [
  {
    q: "Do I have to be on camera?",
    a: "No. If you film, I do the rest. If you don't, I can make ads without you on camera.",
  },
  {
    q: "What do we talk about on the call?",
    a: "What you sell and where buyers drop off now. I tell you what I would fix first. It takes 15 minutes and it's free.",
  },
  {
    q: "What do you need from me before the call?",
    a: "Only a link to your offer. Your website or Instagram is enough.",
  },
  {
    q: "Is the money for ads included?",
    a: "No. You pay for ads separately, straight to the platform.",
  },
  {
    q: "Who will I work with?",
    a: "With me, Nikola. You won't be passed on to an account manager.",
  },
];

export default function Questions() {
  return (
    <section id="questions" className="pb-[90px] max-md:pb-16">
      <div className="wrap grid grid-cols-[1fr_1.5fr] gap-14 max-lg:grid-cols-1 max-lg:gap-8">
        <Reveal>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.025em]">
            Before you book
          </h2>
        </Reveal>
        <div className="border-t border-[var(--color-border)]">
          {QUESTIONS.map(({ q, a }, i) => (
            <details
              key={q}
              open={i === 0}
              className="group border-b border-[var(--color-border)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-[family-name:var(--font-display)] text-[19px] font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  aria-hidden
                  className="text-[26px] leading-none text-[var(--color-accent)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-[17px] text-[var(--color-muted)]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
