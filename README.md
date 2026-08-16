# Vexta Videos

Personal agency portfolio for Vexta Videos, founded by Dimitrije.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Framer Motion
- React Hook Form + Zod
- Lucide React icons

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Structure

```
app/
  layout.tsx        Fonts (Space Grotesk / Inter / JetBrains Mono), metadata
  page.tsx          Assembles all sections
  globals.css       Tailwind v4 @theme tokens + base styles
components/
  Header.tsx        Fixed nav, scroll state, mobile menu
  Hero.tsx          Headline, CTAs, grid + glow signature
  Showreel.tsx      Background-style looping YouTube player (q1lAzHwnsfE)
  Marquee.tsx       Scrolling service strip
  Showcase.tsx      Short/long-form tab switcher, hover metric cards
  Services.tsx      5-step Revenue System
  About.tsx         Founder story
  Stats.tsx         Count-up impact metrics
  Testimonials.tsx  Client grid
  InquiryForm.tsx   RHF + Zod, 3 fields, success state
  Footer.tsx        Social links (IG live, others placeholder)
  Reveal.tsx        Shared scroll-reveal wrapper
data/
  projects.ts       All project, step, stat, testimonial data
lib/
  utils.ts          cn() class merge helper
```

## Design tokens

Set in `app/globals.css` under `@theme`:

- Background `#0C0C0C`
- Text `#F1F1F1`
- Accent `#E59500`
- Card `#181818`, Border `#262626`, Muted `#888888`

## The form

`InquiryForm.tsx` opens the visitor's mail client pre-filled and addressed to
`info@vasicdimitrije.com` (set in `data/projects.ts` as `CONTACT_EMAIL`). You
reply manually from your inbox.

If you later want submissions to land automatically without the visitor's mail
client, swap the `onSubmit` handler for a call to an email service (Resend,
Formspree) or a Next.js API route.

## Notes

- Update portfolio entries and metrics in `data/projects.ts`.
- Instagram links to `https://instagram.com/iam.dimitrije`. LinkedIn, YouTube,
  and X are placeholder `#` links in `components/Footer.tsx`.
