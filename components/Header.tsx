"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Ads", href: "#ads" },
  { label: "Clients", href: "#clients" },
  { label: "What you get", href: "#offer" },
  { label: "Questions", href: "#questions" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] border-b border-transparent transition-all duration-300",
        (scrolled || open) &&
          "border-[var(--color-border)] bg-[rgba(12,12,12,0.94)] backdrop-blur-[14px]"
      )}
    >
      <div className="wrap">
        <nav className="flex h-[76px] items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-[9px] font-[family-name:var(--font-display)] text-[19px] font-bold tracking-[0.02em] whitespace-nowrap max-[360px]:text-[16px]"
          >
            <span className="inline-block h-[11px] w-[11px] rotate-45 bg-[var(--color-accent)]" />
            NIK CONTENT
          </a>

          <div className="hidden gap-[38px] text-sm text-[var(--color-muted)] md:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="transition-colors hover:text-[var(--color-text)]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="whitespace-nowrap rounded-[2px] bg-[var(--color-accent)] px-[22px] py-3 max-md:ml-auto max-md:mr-3 max-md:px-4 font-[family-name:var(--font-display)] text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,68,51,0.5)]"
          >
            Book a call
          </a>

          <button
            type="button"
            className="-mr-[10px] flex h-11 w-11 items-center justify-center text-[var(--color-text)] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {open && (
          <div className="flex flex-col gap-4 border-t border-[var(--color-border)] py-6 md:hidden">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
