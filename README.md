# semolina-landing

New Semolina landing page. Next.js (App Router) + TypeScript.

- **Content:** taken from semolina.io (home, pricing, marketplace, blog). All copy lives in `lib/content.ts`.
- **Design:** follows the *Semolina Dialogue* design system. Every section opens with the visitor's doubt (grey Ask bubble) and Mo's one-line answer (dark Reply bubble), then the proof.
- **Styles:** `app/globals.css` holds the design tokens and the `sd-*` component classes.

## Run

```bash
npm install
npm run dev
```

## Structure

```
app/            layout, page, global styles
components/     Dialogue, Header, HeroWidget, SnippetTabs
components/sections/  one file per page section
lib/content.ts  all copy, plans, FAQ, links
```

## Open items

- Testimonials sit in dashed placeholder cards until confirmed as real customers.
- Hero says "free for 14 days" (from semolina.io) while pricing shows a free plan; pick one story.
- Footer lists GDPR · HIPAA · ISO 27001 · SOC 2 as semolina.io does; confirm before launch.
- Pricing and contact sections will get a UX pass later.
