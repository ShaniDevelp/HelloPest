# Pest Control UAE — website

Lead-generation site for a UAE pest control company. Built for SEO and Google Ads conversion.

Stack: Astro 5 (static) · Tailwind CSS 4 · Cloudflare Workers (static assets).

## Run

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

There are no forms: every quote box is a contact card (WhatsApp, call, email). Leads come in by phone and WhatsApp.

## Pages

| URL | Purpose | Indexed |
|---|---|---|
| `/` | Home | yes |
| `/services` | Service list | yes |
| `/services/[slug]` | 6 service pages (from `src/config.ts`) | yes |
| `/about` | About / trust | yes |
| `/contact` | Contact + map | yes |
| `/lp/pest-control-dubai` | Google Ads landing page (no nav) | no |

## Before launch (search `TODO`)

1. `src/config.ts` — brand, phone, WhatsApp, address, GTM ID, rating, testimonials.
2. Domain in `src/config.ts`, `astro.config.mjs`, `public/robots.txt`.
3. Add `public/og.jpg` (1200×630).
5. Cookie/consent banner that calls `gtag('consent', 'update', …)`.

## Tracking (GTM)

dataLayer events pushed by the site:

- `click_call` — any `tel:` link (`link_location` = where on page)
- `click_whatsapp` — any `wa.me` link


## Deploy (Cloudflare Workers)

Worker `hellopest`, connected to this repo with Workers Builds: every push to `main` builds (`npm run build`) and deploys (`npx wrangler deploy`, config in `wrangler.jsonc`). Static pages come from `dist/`; there is no server code.

Domains: Workers & Pages → hellopest → Domains → add `hellopest.ae` and `www.hellopest.ae`. Redirect the bare domain to www (Rules → Redirect Rules → “Redirect from root to WWW”).

## Languages

English at `/`, Arabic (RTL) at `/ar/`. Page layouts live in `src/views/` and are shared by both languages;
all text is in `src/i18n/ui.ts` (UI) and `src/i18n/content.ts` (services, FAQs, reviews).
