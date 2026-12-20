// Generates the Petropia content model (components + API folders) for Strapi 5.
// Run from the cms/ folder:  node scripts/generate-content-types.mjs
// Safe to re-run: it rewrites schema/component files and only creates
// controllers/routes/services when they are missing.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const write = (path, content, { overwrite = true } = {}) => {
  const full = join(root, path);
  if (!overwrite && existsSync(full)) return;
  mkdirSync(join(full, '..'), { recursive: true });
  writeFileSync(full, typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n');
};

const ICONS = [
  'globe', 'ship', 'box', 'building', 'shield', 'clock', 'tag', 'users', 'handshake',
  'target', 'eye', 'heart', 'leaf', 'cube', 'crane', 'factory', 'cart', 'flask',
  'certificate', 'scale', 'lock', 'award', 'bolt', 'headset', 'truck', 'plane', 'warehouse',
];
const icon = { type: 'enumeration', enum: ICONS };
const media = (multiple = false, allowedTypes = ['images']) => ({ type: 'media', multiple, allowedTypes });
const component = (name, repeatable = false) => ({ type: 'component', component: name, repeatable });

// ---------------------------------------------------------------- components
const components = {
  'shared/seo': {
    displayName: 'SEO',
    attributes: {
      metaTitle: { type: 'string', maxLength: 70 },
      metaDescription: { type: 'text', maxLength: 170 },
      shareImage: media(),
    },
  },
  'shared/link-button': {
    displayName: 'Link button',
    attributes: {
      label: { type: 'string', required: true },
      url: { type: 'string', required: true },
      variant: { type: 'enumeration', enum: ['primary', 'outline', 'dark'], default: 'primary' },
    },
  },
  'shared/stat': {
    displayName: 'Stat',
    attributes: {
      value: { type: 'string', required: true },
      label: { type: 'string', required: true },
      icon,
    },
  },
  'shared/feature': {
    displayName: 'Feature',
    attributes: {
      title: { type: 'string', required: true },
      description: { type: 'text' },
      icon,
    },
  },
  'shared/social-link': {
    displayName: 'Social link',
    attributes: {
      platform: { type: 'enumeration', enum: ['facebook', 'instagram', 'linkedin', 'x', 'youtube', 'whatsapp'], required: true },
      url: { type: 'string', required: true },
    },
  },
  'shared/page-hero': {
    displayName: 'Page hero',
    attributes: {
      title: { type: 'string', required: true },
      subtitle: { type: 'text' },
      backgroundImage: media(),
    },
  },
  'shared/cta': {
    displayName: 'Call to action',
    attributes: {
      title: { type: 'string', required: true },
      subtitle: { type: 'text' },
      button: component('shared.link-button'),
      backgroundImage: media(),
    },
  },
  'network/region': {
    displayName: 'Region',
    attributes: {
      name: { type: 'string', required: true },
      countries: { type: 'text' },
    },
  },
};

// -------------------------------------------------------------- single types
const singles = {
  global: {
    displayName: 'Global settings',
    description: 'Logo, contact details, social links and site-wide stats',
    attributes: {
      siteName: { type: 'string', required: true },
      legalName: { type: 'string' },
      tagline: { type: 'string' },
      logo: media(),
      email: { type: 'email' },
      secondaryEmail: { type: 'email' },
      phone: { type: 'string' },
      secondaryPhone: { type: 'string' },
      address: { type: 'text' },
      workingHours: { type: 'string' },
      socialLinks: component('shared.social-link', true),
      stats: component('shared.stat', true),
      footerText: { type: 'text' },
      defaultSeo: component('shared.seo'),
    },
  },
  'home-page': {
    displayName: 'Home page',
    attributes: {
      heroTitle: { type: 'text', required: true },
      heroAccent: { type: 'string' },
      heroAccentSuffix: { type: 'string' },
      heroSubtitle: { type: 'text' },
      heroImage: media(),
      heroButtons: component('shared.link-button', true),
      industriesEyebrow: { type: 'string' },
      industriesTitle: { type: 'string' },
      commoditiesEyebrow: { type: 'string' },
      commoditiesTitle: { type: 'string' },
      featuredCommodities: { type: 'relation', relation: 'oneToMany', target: 'api::commodity.commodity' },
      whyPartnerTitle: { type: 'string' },
      whyPartnerFeatures: component('shared.feature', true),
      cta: component('shared.cta'),
      seo: component('shared.seo'),
    },
  },
  'about-page': {
    displayName: 'About page',
    attributes: {
      hero: component('shared.page-hero'),
      heading: { type: 'string' },
      body: { type: 'text' },
      images: media(true),
      principles: component('shared.feature', true),
      seo: component('shared.seo'),
    },
  },
  'services-page': {
    displayName: 'Services page',
    attributes: {
      hero: component('shared.page-hero'),
      cta: component('shared.cta'),
      seo: component('shared.seo'),
    },
  },
  'commodities-page': {
    displayName: 'Commodities page',
    attributes: {
      hero: component('shared.page-hero'),
      cta: component('shared.cta'),
      seo: component('shared.seo'),
    },
  },
  'network-page': {
    displayName: 'Global network page',
    attributes: {
      hero: component('shared.page-hero'),
      heading: { type: 'string' },
      intro: { type: 'text' },
      mapImage: media(),
      stats: component('shared.stat', true),
      regions: component('network.region', true),
      seo: component('shared.seo'),
    },
  },
  'certifications-page': {
    displayName: 'Certifications page',
    attributes: {
      hero: component('shared.page-hero'),
      intro: { type: 'text' },
      highlights: component('shared.feature', true),
      seo: component('shared.seo'),
    },
  },
  'contact-page': {
    displayName: 'Contact page',
    attributes: {
      hero: component('shared.page-hero'),
      formTitle: { type: 'string' },
      mapEmbedUrl: { type: 'string' },
      seo: component('shared.seo'),
    },
  },
  'quote-page': {
    displayName: 'Request a quote page',
    attributes: {
      hero: component('shared.page-hero'),
      formTitle: { type: 'string' },
      illustration: media(),
      highlights: component('shared.feature', true),
      seo: component('shared.seo'),
    },
  },
};

// --------------------------------------------------------- collection types
const order = { type: 'integer', default: 0 };
const collections = {
  industry: {
    plural: 'industries',
    displayName: 'Industry',
    attributes: {
      name: { type: 'string', required: true },
      slug: { type: 'uid', targetField: 'name', required: true },
      icon,
      order,
    },
  },
  'commodity-category': {
    plural: 'commodity-categories',
    displayName: 'Commodity category',
    attributes: {
      name: { type: 'string', required: true },
      slug: { type: 'uid', targetField: 'name', required: true },
      order,
      commodities: { type: 'relation', relation: 'oneToMany', target: 'api::commodity.commodity', mappedBy: 'category' },
    },
  },
  commodity: {
    plural: 'commodities',
    displayName: 'Commodity',
    attributes: {
      name: { type: 'string', required: true },
      slug: { type: 'uid', targetField: 'name', required: true },
      description: { type: 'text' },
      image: media(),
      category: { type: 'relation', relation: 'manyToOne', target: 'api::commodity-category.commodity-category', inversedBy: 'commodities' },
      order,
    },
  },
  service: {
    plural: 'services',
    displayName: 'Service',
    attributes: {
      title: { type: 'string', required: true },
      slug: { type: 'uid', targetField: 'title', required: true },
      summary: { type: 'text' },
      description: { type: 'blocks' },
      image: media(),
      icon,
      order,
    },
  },
  certification: {
    plural: 'certifications',
    displayName: 'Certification',
    attributes: {
      title: { type: 'string', required: true },
      image: media(),
      document: media(false, ['files', 'images']),
      order,
    },
  },
  'quote-request': {
    plural: 'quote-requests',
    displayName: 'Quote request',
    draftAndPublish: false,
    attributes: {
      fullName: { type: 'string', required: true, maxLength: 120 },
      email: { type: 'email', required: true },
      phone: { type: 'string', maxLength: 30 },
      companyName: { type: 'string', maxLength: 160 },
      product: { type: 'string', maxLength: 160 },
      quantity: { type: 'string', maxLength: 80 },
      originCountry: { type: 'string', maxLength: 80 },
      destinationCountry: { type: 'string', maxLength: 80 },
      requirements: { type: 'text', maxLength: 3000 },
      status: { type: 'enumeration', enum: ['new', 'contacted', 'quoted', 'closed'], default: 'new', private: true },
    },
  },
  'contact-message': {
    plural: 'contact-messages',
    displayName: 'Contact message',
    draftAndPublish: false,
    attributes: {
      name: { type: 'string', required: true, maxLength: 120 },
      email: { type: 'email', required: true },
      phone: { type: 'string', maxLength: 30 },
      subject: { type: 'string', maxLength: 200 },
      message: { type: 'text', required: true, maxLength: 3000 },
      status: { type: 'enumeration', enum: ['new', 'replied', 'closed'], default: 'new', private: true },
    },
  },
};

// ------------------------------------------------------------------- emit
for (const [path, def] of Object.entries(components)) {
  const [category, name] = path.split('/');
  write(`src/components/${category}/${name}.json`, {
    collectionName: `components_${category}_${name.replace(/-/g, '_')}`,
    info: { displayName: def.displayName },
    options: {},
    attributes: def.attributes,
  });
}

const emitApi = (name, kind, def) => {
  // Strapi needs singular and plural names to differ, single types included.
  const plural = kind === 'singleType' ? `${name}s` : def.plural;
  write(`src/api/${name}/content-types/${name}/schema.json`, {
    kind,
    collectionName: plural.replace(/-/g, '_'),
    info: {
      singularName: name,
      pluralName: plural,
      displayName: def.displayName,
      ...(def.description ? { description: def.description } : {}),
    },
    options: { draftAndPublish: def.draftAndPublish ?? true },
    pluginOptions: {},
    attributes: def.attributes,
  });
  const uid = `api::${name}.${name}`;
  for (const part of ['controller', 'service', 'router']) {
    const folder = part === 'router' ? 'routes' : `${part}s`;
    write(
      `src/api/${name}/${folder}/${name}.ts`,
      `import { factories } from '@strapi/strapi';\n\nexport default factories.createCore${part[0].toUpperCase()}${part.slice(1)}('${uid}');\n`,
      { overwrite: false },
    );
  }
};

for (const [name, def] of Object.entries(singles)) emitApi(name, 'singleType', def);
for (const [name, def] of Object.entries(collections)) emitApi(name, 'collectionType', def);

console.log(
  `Wrote ${Object.keys(components).length} components, ${Object.keys(singles).length} single types, ${Object.keys(collections).length} collection types.`,
);
