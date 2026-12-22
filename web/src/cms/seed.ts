import config from '@payload-config';
import { getPayload } from 'payload';
import { ICONS, slugify } from './fields';

// Starter content taken from the approved Petropia mockup (design/).
// Run it once with `npm run seed`: it stops if Global settings already exist,
// and saves everything or nothing. Images are not seeded; upload them in /admin.

type IconName = (typeof ICONS)[number];
type LinkVariant = 'primary' | 'outline' | 'dark';

const link = (label: string, url: string, variant: LinkVariant = 'primary') => ({ label, url, variant });
const feature = (title: string, description: string, icon: IconName) => ({ title, description, icon });
const stat = (value: string, label: string, icon: IconName) => ({ value, label, icon });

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

const INDUSTRIES: [string, IconName][] = [
  ['Agriculture', 'leaf'],
  ['Metals & Minerals', 'cube'],
  ['Construction', 'crane'],
  ['Manufacturing', 'factory'],
  ['Retail & FMCG', 'cart'],
  ['Pharmaceuticals', 'flask'],
];

const SERVICES: [string, string, IconName][] = [
  ['Import & Export', 'Global trade solutions with complete documentation and compliance.', 'ship'],
  ['Sourcing & Procurement', 'We source quality products from trusted suppliers worldwide.', 'handshake'],
  ['Freight Forwarding', 'Air, sea and land freight solutions with best transit time.', 'plane'],
  ['Customs Clearance', 'Smooth customs clearance with regulatory compliance.', 'shield'],
  ['Warehousing & Distribution', 'Secure storage and efficient distribution solutions.', 'warehouse'],
  ['Logistics & Supply Chain', 'End-to-end supply chain management for your business.', 'truck'],
];

const CERTIFICATIONS = ['IEC Certificate', 'ISO Certificate', 'Trade License', 'GST Registration'];

const published = { _status: 'published' as const };

const payload = await getPayload({ config });

async function seed(transactionID: number | string | undefined) {
  const options = { req: { transactionID }, context: { disableRevalidate: true } };

  // Collections ---------------------------------------------------------
  const commodityIds: Record<string, number> = {};
  for (const [c, [category, items]] of Object.entries(COMMODITIES).entries()) {
    const cat = await payload.create({
      collection: 'commodity-categories',
      ...options,
      data: { name: category, slug: slugify(category), order: c, ...published },
    });
    for (const [i, name] of items.entries()) {
      const doc = await payload.create({
        collection: 'commodities',
        ...options,
        data: { name, slug: slugify(name), order: i, category: cat.id, ...published },
      });
      commodityIds[name] = doc.id;
    }
  }

  for (const [i, [name, icon]] of INDUSTRIES.entries()) {
    await payload.create({ collection: 'industries', ...options, data: { name, slug: slugify(name), icon, order: i, ...published } });
  }

  for (const [i, [title, summary, icon]] of SERVICES.entries()) {
    await payload.create({
      collection: 'services',
      ...options,
      data: { title, slug: slugify(title), summary, icon, order: i, ...published },
    });
  }

  for (const [i, title] of CERTIFICATIONS.entries()) {
    await payload.create({ collection: 'certifications', ...options, data: { title, order: i, ...published } });
  }

  // Pages ---------------------------------------------------------------
  await payload.updateGlobal({
    slug: 'site-settings',
    ...options,
    data: {
      _status: 'published',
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
  });

  await payload.updateGlobal({
    slug: 'home-page',
    ...options,
    data: {
      _status: 'published',
      heroTitle: 'Global Connections.\nSmarter Trade.',
      heroAccent: 'Stronger',
      heroAccentSuffix: 'Futures.',
      heroSubtitle: 'Reliable import, export and logistics solutions connecting markets, delivering excellence.',
      heroButtons: [link('Explore Services', '/services'), link('Contact Us', '/contact', 'outline')],
      industriesEyebrow: 'Who we connect with',
      industriesTitle: 'Industries We Serve',
      commoditiesEyebrow: 'Our commodities',
      commoditiesTitle: 'Diverse Products. Global Impact.',
      featuredCommodities: FEATURED.map((n) => commodityIds[n]),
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
  });

  await payload.updateGlobal({
    slug: 'about-page',
    ...options,
    data: {
      _status: 'published',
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
  });

  await payload.updateGlobal({
    slug: 'services-page',
    ...options,
    data: {
      _status: 'published',
      hero: { title: 'Our Services' },
      cta: {
        title: 'Need a customized solution?',
        subtitle: 'Contact us today and our team will get back to you.',
        button: link('Get a Quote', '/request-a-quote'),
      },
    },
  });

  await payload.updateGlobal({
    slug: 'commodities-page',
    ...options,
    data: {
      _status: 'published',
      hero: { title: 'Our Commodities' },
      cta: {
        title: "Can't find what you are looking for?",
        subtitle: 'We can source it for you.',
        button: link('Get in Touch', '/contact'),
      },
    },
  });

  await payload.updateGlobal({
    slug: 'network-page',
    ...options,
    data: {
      _status: 'published',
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
  });

  await payload.updateGlobal({
    slug: 'certifications-page',
    ...options,
    data: {
      _status: 'published',
      hero: { title: 'Certifications' },
      intro: 'We follow international standards and comply with all regulatory requirements.',
      highlights: [
        feature('Quality Assured', '', 'award'),
        feature('Legal Compliance', '', 'scale'),
        feature('Secure Transactions', '', 'lock'),
        feature('Ethical Business', '', 'handshake'),
      ],
    },
  });

  await payload.updateGlobal({
    slug: 'contact-page',
    ...options,
    data: {
      _status: 'published',
      hero: { title: 'Contact Us' },
      formTitle: 'Send Us a Message',
    },
  });

  await payload.updateGlobal({
    slug: 'quote-page',
    ...options,
    data: {
      _status: 'published',
      hero: { title: 'Request a Quote' },
      formTitle: 'Get Best Quote',
      highlights: [
        feature('Quick Response', '', 'bolt'),
        feature('Best Pricing', '', 'tag'),
        feature('Safe & Secure', '', 'shield'),
        feature('Reliable Support', '', 'headset'),
      ],
    },
  });
}

const existing = await payload.findGlobal({ slug: 'site-settings' });
if (existing?.id) {
  payload.logger.info('Content already exists; nothing to seed.');
} else {
  const transactionID = (await payload.db.beginTransaction()) ?? undefined;
  try {
    await seed(transactionID);
    if (transactionID) await payload.db.commitTransaction(transactionID);
    payload.logger.info('Starter content ready.');
  } catch (err) {
    if (transactionID) await payload.db.rollbackTransaction(transactionID);
    throw err;
  }
}
process.exit(0);
