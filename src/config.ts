// Central business data. Every placeholder marked TODO must be replaced before launch.
// Keep NAP (name, address, phone) identical to the Google Business Profile.
// Translatable content lives in src/i18n/.

export const site = {
  name: 'Hello Pest',
  url: 'https://www.example.ae', // TODO: real domain (also in astro.config.mjs + robots.txt)
  phoneDisplay: '+971 55 698 5458',
  phoneHref: 'tel:+971556985458',
  whatsapp: '971556985458', // digits only, no +
  email: 'info@example.ae', // TODO
  address: {
    street: 'Office 000, Business Bay', // TODO
    city: 'Dubai',
    region: 'Dubai',
    country: 'AE',
  },
  geo: { lat: 25.1865, lng: 55.2654 }, // TODO
  dmLicense: 'DM-00000', // TODO: Dubai Municipality pest control licence no.
  openingHoursSpec: { days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], opens: '08:00', closes: '22:00' },
  gtmId: '', // TODO: 'GTM-XXXXXXX' — leave empty to disable tracking in dev
  googleRating: '4.9', // TODO: real Google rating, or remove from UI
  googleReviewCount: '300+', // TODO
  homesTreated: '12000', // TODO: real figure
};

export const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
