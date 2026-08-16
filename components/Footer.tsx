import { Instagram, Linkedin, MessageCircle } from "lucide-react";
import {
  INSTAGRAM_URL,
  LINKEDIN_URL,
  TWITTER_URL,
  WHATSAPP_URL,
} from "@/data/projects";

const SOCIALS = [
  { icon: Instagram, href: INSTAGRAM_URL, label: "Instagram" },
  { icon: Linkedin, href: LINKEDIN_URL, label: "LinkedIn" },
  { icon: MessageCircle, href: WHATSAPP_URL, label: "WhatsApp" },
];

function XIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 1.5h3.68l-8.04 9.19L24 22.5h-7.4l-5.8-7.58L4.16 22.5H.47l8.6-9.83L0 1.5h7.59l5.24 6.93L18.9 1.5zm-1.3 18.8h2.04L6.49 3.6H4.3L17.6 20.3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] pb-10 pt-[60px]">
      <div className="wrap">
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-[var(--color-border)] pb-10">
          <div>
            <a
              href="#top"
              className="mb-[14px] flex items-center gap-[9px] font-[family-name:var(--font-display)] text-[19px] font-bold tracking-[0.02em]"
            >
              <span className="inline-block h-[11px] w-[11px] rotate-45 bg-[var(--color-accent)]" />
              NIK CONTENT
            </a>
            <p className="max-w-[34ch] text-[15px] text-[var(--color-muted)]">
              Content marketing that turns attention into real growth. Founded
              and run by Nikola Nikolić.
            </p>
          </div>

          <div className="flex gap-[14px]">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-[3px] border border-[var(--color-border)] text-[var(--color-muted)] transition-all duration-200 hover:-translate-y-[3px] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Icon size={19} />
              </a>
            ))}
            <a
              href={TWITTER_URL}
              aria-label="Twitter / X"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-[3px] border border-[var(--color-border)] text-[var(--color-muted)] transition-all duration-200 hover:-translate-y-[3px] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <XIcon />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-[30px] font-[family-name:var(--font-mono)] text-[13px] text-[var(--color-muted)]">
          <span>© 2026 Nik Content — All rights reserved.</span>
          <span>Built for brands who want growth, not just views.</span>
        </div>
      </div>
    </footer>
  );
}
