import type { Core } from '@strapi/strapi';

// Starter content taken from the approved Petropia mockup (design/).
// Runs once: it is skipped as soon as Global settings exist.
// Images are not seeded; upload them in the admin panel.

const link = (label: string, url: string, variant = 'primary') => ({ label, url, variant });
const feature = (title: string, description: string, icon: string) => ({ title, description, icon });
const stat = (value: string, label: string, icon: string) => ({ value, label, icon });

const STATS = [
  stat('100+', 'Countries Served', 'globe'),
  stat('5000+', 'Shipments Delivered', 'ship'),
  stat('50+', 'Commodities Traded', 'box'),
  stat('1000+', 'Satisfied Clients', 'building'),
];

const COMMODITIES: Record<string, string[]> = {
  Agricultural: ['Grains', 'Pulses & Legumes', 'Oilseeds', 'Spices', 'Rice', 'Sugar'],
  'Metals & Minerals': ['Ferrous Metals', 'Non-Ferrous Metals', 'Steel Products', 'Minerals & Ores', 'Scrap Materials'],
  'Construction Materials': ['Cement', 'Steel (TMT, Rebar, Structures)', 'Aggregates & Stones', 'Bricks & Blocks', 'Building Materials'],
};
const FEATURED = ['Grains', 'Pulses & Legumes', 'Spices', 'Oilseeds'];

const INDUSTRIES = [
  ['Agriculture', 'leaf'],
  ['Metals & Minerals', 'cube'],
  ['Construction', 'crane'],
  ['Manufacturing', 'factory'],
  ['Retail & FMCG', 'cart'],
  ['Pharmaceuticals', 'flask'],
];

const SERVICES = [
  ['Import & Export', 'Global trade solutions with complete documentation and compliance.', 'ship'],
  ['Sourcing & Procurement', 'We source quality products from trusted suppliers worldwide.', 'handshake'],
  ['Freight Forwarding', 'Air, sea and land freight solutions with best transit time.', 'plane'],
  ['Customs Clearance', 'Smooth customs clearance with regulatory compliance.', 'shield'],
  ['Warehousing & Distribution', 'Secure storage and efficient distribution solutions.', 'warehouse'],
  ['Logistics & Supply Chain', 'End-to-end supply chain management for your business.', 'truck'],
];

const CERTIFICATIONS = ['IEC Certificate', 'ISO Certificate', 'Trade License', 'GST Registration'];

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function seedInitialContent(strapi: Core.Strapi) {
  const docs = strapi.documents;
  if (await docs('api::global.global').findFirst()) return;

  strapi.log.info('[petropia] Seeding starter content…');
  const published = { status: 'published' as const };

  // Collections ---------------------------------------------------------
  const commodityIds: Record<string, string> = {};
  let catOrder = 0;
  for (const [category, items] of Object.entries(COMMODITIES)) {
    const cat = await docs('api::commodity-category.commodity-category').create({
      data: { name: category, slug: slugify(category), order: catOrder++ },
      ...published,
    });
    let i = 0;
    for (const name of items) {
      const c = await docs('api::commodity.commodity').create({
        data: { name, slug: slugify(name), order: i++, category: cat.documentId },
        ...published,
      });
      commodityIds[name] = c.documentId;
    }
  }

  for (const [i, [name, icon]] of INDUSTRIES.entries()) {
    await docs('api::industry.industry').create({
      data: { name, slug: slugify(name), icon: icon as any, order: i },
      ...published,
    });
  }

  for (const [i, [title, summary, icon]] of SERVICES.entries()) {
    await docs('api::service.service').create({
      data: { title, slug: slugify(title), summary, icon: icon as any, order: i },
      ...published,
    });
  }

  for (const [i, title] of CERTIFICATIONS.entries()) {
    await docs('api::certification.certification').create({ data: { title, order: i }, ...published });
  }

  // Single types --------------------------------------------------------
  const singles: Record<string, Record<string, unknown>> = {
    'api::global.global': {
      siteName: 'Petropia Ventures',
      legalName: 'Petropia Ventures Pvt. Ltd.',
      tagline: 'Import • Export • Global Connections',
      email: 'info@petropiaventures.com',
      phone: '+91 9589816733',
      address: 'New Delhi, India', // TODO: full registered address
      workingHours: 'Monday – Saturday, 10:00 AM to 6:00 PM',
      stats: STATS,
      footerText: 'Reliable import, export and logistics solutions connecting markets, delivering excellence.',
      defaultSeo: {
        metaTitle: 'Petropia Ventures Pvt. Ltd. | Import, Export & Global Trade',
        metaDescription:
          'Reliable import, export and logistics solutions connecting markets, delivering excellence.',
      },
    },
    'api::home-page.home-page': {
      heroTitle: 'Global Connections.\nSmarter Trade.',
      heroAccent: 'Stronger',
      heroAccentSuffix: 'Futures.',
      heroSubtitle: 'Reliable import, export and logistics solutions connecting markets, delivering excellence.',
      heroButtons: [link('Explore Services', '/services'), link('Contact Us', '/contact', 'outline')],
      industriesEyebrow: 'Who we connect with',
      industriesTitle: 'Industries We Serve',
      commoditiesEyebrow: 'Our commodities',
      commoditiesTitle: 'Diverse Products. Global Impact.',
      featuredCommodities: FEATURED.map((n) => commodityIds[n]).filter(Boolean),
      whyPartnerTitle: 'Why Partner With Petropia Ventures?',
      whyPartnerFeatures: [
        feature('Global Network', 'Wide network of trusted partners.', 'globe'),
        feature('Quality Assured', 'Strict quality checks and compliance.', 'shield'),
        feature('On-Time Delivery', 'Timely shipments, every time.', 'clock'),
        feature('Competitive Pricing', 'Best value with transparent deals.', 'tag'),
        feature('Customer First', 'Your success is our priority.', 'users'),
      ],
      cta: {
        title: 'Ready to Expand Your Global Business?',
        subtitle: "Let's build strong partnerships and grow together.",
        button: link('Get a Quote', '/request-a-quote'),
      },
    },
    'api::about-page.about-page': {
      hero: { title: 'About Us' },
      heading: 'Built on Trust. Driven by Commitment.',
      body:
        'Petropia Ventures Pvt. Ltd. is a dynamic global trading company committed to delivering high-quality products and reliable services. Our expertise spans across multiple industries, enabling businesses to source, trade and grow with confidence.',
      principles: [
        feature('Our Mission', 'To deliver value through quality products, efficient logistics and long-term partnerships.', 'target'),
        feature('Our Vision', 'To be a globally recognized trading company known for reliability, integrity and excellence.', 'eye'),
        feature('Our Values', 'Integrity, transparency, quality and commitment are the foundation of everything we do.', 'heart'),
      ],
    },
    'api::services-page.services-page': {
      hero: { title: 'Our Services' },
      cta: {
        title: 'Need a customized solution?',
        subtitle: 'Contact us today and our team will get back to you.',
        button: link('Get a Quote', '/request-a-quote'),
      },
    },
    'api::commodities-page.commodities-page': {
      hero: { title: 'Our Commodities' },
      cta: {
        title: "Can't find what you are looking for?",
        subtitle: 'We can source it for you.',
        button: link('Get in Touch', '/contact'),
      },
    },
    'api::network-page.network-page': {
      hero: { title: 'Global Network' },
      heading: 'Connecting Markets. Creating Opportunities.',
      intro: 'We are connected with a strong network of partners, suppliers and agents across the globe.',
      stats: [
        stat('100+', 'Countries', 'globe'),
        stat('200+', 'Partners', 'handshake'),
        stat('5000+', 'Shipments', 'ship'),
        stat('1000+', 'Clients', 'users'),
      ],
      regions: [
        { name: 'Asia', countries: 'India, China, UAE, Singapore, Malaysia, Indonesia, Thailand and more.' },
        { name: 'Middle East', countries: 'UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain and more.' },
        { name: 'Africa', countries: 'South Africa, Egypt, Kenya, Tanzania, Nigeria and more.' },
        { name: 'Europe', countries: 'Germany, Netherlands, UK, Turkey and other major countries.' },
      ],
    },
    'api::certifications-page.certifications-page': {
      hero: { title: 'Certifications' },
      intro: 'We follow international standards and comply with all regulatory requirements.',
      highlights: [
        feature('Quality Assured', '', 'award'),
        feature('Legal Compliance', '', 'scale'),
        feature('Secure Transactions', '', 'lock'),
        feature('Ethical Business', '', 'handshake'),
      ],
    },
    'api::contact-page.contact-page': {
      hero: { title: 'Contact Us' },
      formTitle: 'Send Us a Message',
    },
    'api::quote-page.quote-page': {
      hero: { title: 'Request a Quote' },
      formTitle: 'Get Best Quote',
      highlights: [
        feature('Quick Response', '', 'bolt'),
        feature('Best Pricing', '', 'tag'),
        feature('Safe & Secure', '', 'shield'),
        feature('Reliable Support', '', 'headset'),
      ],
    },
  };

  for (const [uid, data] of Object.entries(singles)) {
    await docs(uid as any).create({ data: data as any, ...published });
  }

  strapi.log.info('[petropia] Starter content ready.');
}
