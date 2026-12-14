# Pest Control UAE — website

Lead-generation site for a UAE pest control company. Built for SEO and Google Ads conversion.

Stack: Astro 5 (static) · Tailwind CSS 4 · Cloudflare Pages + Pages Functions.

## Run

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

The quote form posts to `/api/lead` (Cloudflare Pages Function in `functions/`). It does not run under `astro dev`. To test it locally:

```bash
npm run build && npx wrangler pages dev dist
```

## Pages

| URL | Purpose | Indexed |
|---|---|---|
| `/` | Home | yes |
| `/services` | Service list | yes |
| `/services/[slug]` | 6 service pages (from `src/config.ts`) | yes |
| `/about` | About / trust | yes |
| `/contact` | Contact + map + form | yes |
| `/lp/pest-control-dubai` | Google Ads landing page (no nav) | no |
| `/thank-you` | Post-form; fires `generate_lead` | no |

## Before launch (search `TODO`)

1. `src/config.ts` — brand, phone, WhatsApp, address, DM licence, GTM ID, rating, testimonials.
2. Domain in `src/config.ts`, `astro.config.mjs`, `public/robots.txt`.
3. Add `public/og.jpg` (1200×630).
4. Cloudflare Pages env var `LEAD_WEBHOOK_URL` (Google Sheet via Apps Script, Zapier, or CRM).
5. Cookie/consent banner that calls `gtag('consent', 'update', …)`.

## Tracking (GTM)

dataLayer events pushed by the site:

- `click_call` — any `tel:` link (`link_location` = where on page)
- `click_whatsapp` — any `wa.me` link
- `generate_lead` — on `/thank-you` after a real form submit, with `user_data.phone_number` for enhanced conversions

Form leads also carry `gclid` / `gbraid` / `wbraid` / UTM / landing page (stored 90 days in localStorage), ready for offline conversion import into Google Ads.

## Deploy (Cloudflare Pages)

Workers & Pages → Create → Pages → Connect to Git → this repo.

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Output directory | `dist` |
| Env var | `NODE_VERSION` = `20` |
| Env var | `LEAD_WEBHOOK_URL` = where form leads are sent |

The `functions/` folder (form backend at `/api/lead`) deploys automatically. Every push to `main` redeploys.

## Languages

English at `/`, Arabic (RTL) at `/ar/`. Page layouts live in `src/views/` and are shared by both languages;
all text is in `src/i18n/ui.ts` (UI) and `src/i18n/content.ts` (services, FAQs, reviews).
