import { site } from '../config';

export const faqSchema = (items: { q: string; a: string }[], inLanguage: string) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage,
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbSchema = (crumbs: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: `${site.url}${c.path}`,
  })),
});

export const serviceSchema = (s: { name: string; description: string; priceFrom: number }, path: string, inLanguage: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: s.name,
  name: s.name,
  description: s.description,
  inLanguage,
  url: `${site.url}${path}`,
  provider: { '@id': `${site.url}/#business` },
  areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
  offers: { '@type': 'Offer', priceCurrency: 'AED', price: s.priceFrom },
});
