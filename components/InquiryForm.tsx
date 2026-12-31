"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/data/projects";
import Reveal from "./Reveal";

const schema = z.object({
  name: z.string().min(1, "Enter your name."),
  email: z.string().email("Enter a valid email."),
  offer: z.string().min(1, "Add a link, or say what you sell."),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const POINTS = [
  "Free 15-minute call",
  "I tell you what I would fix first",
  "You know the price before we start",
];

const FORM_NAME = "contact";

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map(
      (key) =>
        encodeURIComponent(key) + "=" + encodeURIComponent(data[key])
    )
    .join("&");
}

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [mail, setMail] = useState(`mailto:${CONTACT_EMAIL}`);
  const [sending, setSending] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setSending(true);
    const text = `Name: ${data.name}\nEmail: ${data.email}\nOffer: ${data.offer}\n\n${data.message || ""}`;
    setMail(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Call with Nik Content")}&body=${encodeURIComponent(text)}`
    );
    setError(false);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": FORM_NAME,
          name: data.name,
          email: data.email,
          offer: data.offer,
          message: data.message || "",
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-[110px] max-md:py-20">
      <div className="wrap">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,68,51,0.1),transparent_65%)] blur-[10px]" />

        <Reveal className="relative grid grid-cols-2 gap-16 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-card)] p-[60px] max-lg:grid-cols-1 max-lg:gap-10 max-lg:p-10 max-md:p-6">
          <div>
            <span className="eyebrow">Book a Call</span>
            <h2 className="my-5 font-[family-name:var(--font-display)] text-[clamp(30px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em]">
              Tell me what you sell.
            </h2>
            <p className="text-[17px] text-[var(--color-muted)]">
              I&apos;ll reply within 24 hours and we&apos;ll set up the call. 
            </p>
            <div className="mt-8 grid gap-4">
              {POINTS.map((p) => (
                <div key={p} className="flex items-center gap-3 text-[15px]">
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[rgba(255,68,51,0.15)] text-[var(--color-accent)]">
                    <Check size={13} />
                  </span>
                  {p}
                </div>
              ))}
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-[2px] border border-[#555] px-[26px] py-[14px] text-center font-[family-name:var(--font-display)] text-[15px] font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] max-md:block"
            >
              Or message me on WhatsApp
            </a>
            <figure className="mt-10 border-t border-[var(--color-border)] pt-7 max-lg:hidden">
              <blockquote className="font-[family-name:var(--font-display)] text-[19px] font-medium leading-[1.35]">
                &ldquo;Very talented and very good, and I recommend them without
                reservation.&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-sm text-[var(--color-muted)]">
                Scott Nathan, Host of the Bad Decisions Podcast
              </figcaption>
            </figure>
          </div>

          <div>
            {submitted ? (
              <div className="rounded-[4px] border border-[var(--color-accent)] bg-[rgba(255,68,51,0.1)] p-[18px] font-[family-name:var(--font-display)] font-medium text-[var(--color-accent)]">
                Got it. I&apos;ll reach out within 24 hours to lock your call.
              </div>
            ) : (
              <form
                name={FORM_NAME}
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-[18px]"
              >
                {/* Netlify needs these hidden fields */}
                <input type="hidden" name="form-name" value={FORM_NAME} />
                <p className="hidden">
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" />
                  </label>
                </p>

                <Field id="name" label="Name *" error={errors.name?.message}>
                  <input
                    id="name"
                    autoComplete="name"
                    type="text"
                    placeholder="Your name"
                    {...register("name")}
                    className="w-full rounded-[3px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[14px] text-[16px] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                </Field>

                <Field id="email" label="Email *" error={errors.email?.message}>
                  <input
                    id="email"
                    autoComplete="email"
                    type="email"
                    placeholder="you@company.com"
                    {...register("email")}
                    className="w-full rounded-[3px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[14px] text-[16px] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                </Field>

                <Field id="offer-link" label="Link to your offer *" error={errors.offer?.message}>
                  <input
                    id="offer-link"
                    type="text"
                    placeholder="Website or Instagram"
                    {...register("offer")}
                    className="w-full rounded-[3px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[14px] text-[16px] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                </Field>

                <Field id="message" label="What do you need, and when can you talk?">
                  <textarea
                    id="message"
                    placeholder="More calls. Tuesday after 3 pm, London time."
                    {...register("message")}
                    className="min-h-[96px] w-full resize-y rounded-[3px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[14px] text-[16px] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                </Field>

                {error && (
                  <div role="alert" className="text-[15px] text-[#ff6b6b]">
                    The form didn&apos;t go through.{" "}
                    <a href={mail} className="underline">
                      Send it as an email instead
                    </a>
                    , your text is already filled in.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-1.5 rounded-[2px] bg-[var(--color-accent)] p-4 font-[family-name:var(--font-display)] text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,68,51,0.5)] disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Book my free call"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.08em] text-[var(--color-muted)]">
        {label}
      </label>
      {children}
      {error && <div className="mt-1.5 text-[13px] text-[#ff6b6b]">{error}</div>}
    </div>
  );
}
