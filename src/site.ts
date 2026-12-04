// The studio's facts, in one place: every page, the search data, llms.txt and robots.txt read them from here.
export const SITE = {
  url: 'https://pulli-labs.kish-f51.workers.dev',
  name: 'Pulli Labs',
  place: 'Soorankudy, Nagercoil, Kanyakumari district, Tamil Nadu, India',
  town: 'Nagercoil',
  phone: '+91 98945 00195',
  tel: '+919894500195',
  whatsapp: 'https://wa.me/919894500195',
  hours: 'Monday to Saturday, 10 am to 7 pm (India time)',
  title: 'Pulli Labs · Billing software and apps, Nagercoil',
  description:
    'Pulli Labs is a software studio in Nagercoil, Kanyakumari district. We make Kadai, billing software for shops ' +
    '(GST bills, stock, expiry, Tamil voice orders, online orders), and build web and mobile apps for businesses.',
} as const;

/** schema.org data for the home page: the studio (address, phone, hours, area served) and Kadai. */
export const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService', '@id': `${SITE.url}/#studio`, name: SITE.name, url: `${SITE.url}/`,
      telephone: SITE.phone, image: `${SITE.url}/og.png`, logo: `${SITE.url}/apple-touch-icon.png`, description: SITE.description,
      address: { '@type': 'PostalAddress', streetAddress: 'Soorankudy', addressLocality: 'Nagercoil', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
      areaServed: [
        { '@type': 'City', name: 'Nagercoil' },
        { '@type': 'AdministrativeArea', name: 'Kanyakumari district' },
        { '@type': 'State', name: 'Tamil Nadu' },
      ],
      openingHours: 'Mo-Sa 10:00-19:00', knowsLanguage: ['ta', 'en'],
    },
    {
      '@type': 'SoftwareApplication', name: 'Kadai', applicationCategory: 'BusinessApplication', operatingSystem: 'Android, iOS, Web',
      publisher: { '@id': `${SITE.url}/#studio` },
      description: 'Billing software for shops: counter billing, GST bills, stock and expiry, Tamil voice orders and online orders. Paid monthly or yearly.',
    },
  ],
};

/** The company and policy pages, in the footer's order. */
export const PAGES = [
  { path: '/about', title: 'About us' },
  { path: '/contact', title: 'Contact us' },
  { path: '/terms', title: 'Terms and conditions' },
  { path: '/privacy', title: 'Privacy policy' },
  { path: '/refunds', title: 'Cancellation and refund policy' },
] as const;
