# Pest Control UAE — website

Lead-generation site for a UAE pest control company. Built for SEO and Google Ads conversion.

Stack: Astro 5 (static) · Tailwind CSS 4 · Cloudflare Workers (static assets + a small form Worker).

## Run

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

The quote form posts to `/api/lead`, handled by the Worker in `worker/`. It does not run under `astro dev`. To test it locally:

```bash
npm run build && npx wrangler dev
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
4. Worker secret `LEAD_WEBHOOK_URL` (see “Form leads” below).
5. Cookie/consent banner that calls `gtag('consent', 'update', …)`.

## Tracking (GTM)

dataLayer events pushed by the site:

- `click_call` — any `tel:` link (`link_location` = where on page)
- `click_whatsapp` — any `wa.me` link
- `generate_lead` — on `/thank-you` after a real form submit, with `user_data.phone_number` for enhanced conversions

Form leads also carry `gclid` / `gbraid` / `wbraid` / UTM / landing page (stored 90 days in localStorage), ready for offline conversion import into Google Ads.

## Deploy (Cloudflare Workers)

Worker `hellopest`, connected to this repo with Workers Builds: every push to `main` builds (`npm run build`) and deploys (`npx wrangler deploy`, config in `wrangler.jsonc`). Static pages come from `dist/`; only `/api/*` runs the Worker code.

Domains: Workers & Pages → hellopest → Domains → add `hellopest.ae` and `www.hellopest.ae`. Redirect the bare domain to www (Rules → Redirect Rules → “Redirect from root to WWW”).

## Form leads

`/api/lead` validates the form, logs every lead to the Worker logs (hellopest → Observability), and POSTs it as JSON to `LEAD_WEBHOOK_URL`.

Google Sheet setup:

1. New Google Sheet → Extensions → Apps Script → paste the script below → Save.
2. Deploy → New deployment → Web app · Execute as: Me · Who has access: Anyone → Deploy → copy the `/exec` URL.
3. Cloudflare → Workers & Pages → hellopest → Settings → Variables and Secrets → Add → Type **Secret**, name `LEAD_WEBHOOK_URL`, value = that URL → Deploy.

```js
const NOTIFY = ''; // optional: email address to alert on every lead

function doPost(e) {
  const lead = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const cols = ['submitted_at', 'name', 'phone', 'service', 'property', 'area', 'lang', 'page',
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'landing', 'ip_country'];
  if (sheet.getLastRow() === 0) sheet.appendRow(cols);
  // Leading ' keeps phone numbers as text so Sheets doesn't drop the 0.
  sheet.appendRow(cols.map((c) => (c === 'phone' ? "'" : '') + (lead[c] || '')));
  if (NOTIFY) MailApp.sendEmail(NOTIFY, `New lead: ${lead.name} (${lead.service})`,
    cols.map((c) => `${c}: ${lead[c] || ''}`).join('\n'));
  return ContentService.createTextOutput('ok');
}
```

## Languages

English at `/`, Arabic (RTL) at `/ar/`. Page layouts live in `src/views/` and are shared by both languages;
all text is in `src/i18n/ui.ts` (UI) and `src/i18n/content.ts` (services, FAQs, reviews).
