// POST /api/lead: receives the quote form, forwards the lead to a webhook, redirects to /thank-you.
//
// Secret (Workers & Pages → hellopest → Settings → Variables and Secrets):
//   LEAD_WEBHOOK_URL  — e.g. a Google Apps Script web app that appends rows to a Sheet,
//                       a Zapier/Make hook, or a CRM endpoint. Receives JSON.
// Every lead is also written to the Worker logs (Observability), so none is lost if the webhook fails.

const FIELDS = [
  'name', 'phone', 'service', 'property', 'area', 'lang',
  'gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'landing', 'page',
];

export async function handleLead(request, env) {
  const form = await request.formData();
  const back = (path) => Response.redirect(new URL(path, request.url).toString(), 303);

  const ar = form.get('lang') === 'ar';
  const thanks = ar ? '/ar/thank-you' : '/thank-you';
  const contact = ar ? '/ar/contact' : '/contact';

  // Honeypot filled → silently pretend success.
  if (form.get('company')) return back(thanks);

  const lead = {};
  for (const k of FIELDS) lead[k] = String(form.get(k) ?? '').trim().slice(0, 300);

  const phoneDigits = lead.phone.replace(/[^0-9]/g, '');
  if (lead.name.length < 2 || phoneDigits.length < 9) return back(`${contact}?error=1`);

  lead.submitted_at = new Date().toISOString();
  lead.ip_country = request.headers.get('cf-ipcountry') || '';

  console.log('LEAD', JSON.stringify(lead));
  if (env.LEAD_WEBHOOK_URL) {
    try {
      const res = await fetch(env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(lead),
      });
      if (!res.ok) console.error('Lead webhook failed', res.status, JSON.stringify(lead));
    } catch (err) {
      console.error('Lead webhook failed', String(err), JSON.stringify(lead));
    }
  }

  return back(thanks);
}
