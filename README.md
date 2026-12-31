# Nik Content

One-page site for Nik Content (Next.js, TypeScript).

```bash
npm install
npm run dev
npm run build
```

- Texts: in `components/` (Hero, Offer, About, Questions, InquiryForm)
- Videos, client quotes and contact links: `data/projects.ts`
- Look: `app/globals.css`
- Silent loops are in `public/clips`, still images in `public/stills`

The contact form uses Netlify Forms (`public/__forms.html`). On any other host it
offers the visitor a pre-filled email instead.

