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

## SEO

- Keyword-led title, description, canonical, Open Graph and Twitter tags (`app/layout.tsx`).
- JSON-LD: Organization, SoftwareApplication (public plan prices) and FAQPage, built from the same data the page shows (`app/page.tsx`).
- `robots.txt` and `sitemap.xml` (`app/robots.ts`, `app/sitemap.ts`).
- One H1. Each section's H2 is Mo's reply; the mono eyebrow above names the topic.

## Open items

- **Add-on prices:** set `price` on each item in `addOns` (`lib/content.ts`). Now `[PRICE TBC]`.
- **Add-ons are new offers.** WhatsApp, website build, extra website/phone line and branding removal are not on semolina.io yet. Confirm each is sold before launch.
- Testimonials and compliance badges from semolina.io were left out until verified.
- Analytics numbers are a labelled sample workspace.
- **SEO inputs still needed:** real customer quotes/logos/numbers, social profile URLs (`sameAs`) and a logo file for the Organization data in `lib/seo.tsx`.
- **"24/7" is not claimed anywhere** until confirmed.
- Share images live in `public/og/` (re-render them if headlines change). Bump `site.updated` in `lib/content.ts` when copy changes; it feeds sitemap `lastmod`.

## Pages

| Path | Source |
| --- | --- |
| `/` | `app/page.tsx` + `components/sections/*` |
| `/pricing` | `app/pricing/page.tsx` |
| `/shopify`, `/ai-phone-agent`, `/for/saas`, `/for/service-businesses` | `lib/solutions.ts` rendered by `components/SolutionPage.tsx` |
| `/mo` | `components/mo/*` |
