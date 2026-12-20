import type { Core } from '@strapi/strapi';

// Content the website reads without logging in.
const PUBLIC_SINGLE_TYPES = [
  'global',
  'home-page',
  'about-page',
  'services-page',
  'commodities-page',
  'network-page',
  'certifications-page',
  'contact-page',
  'quote-page',
];
const PUBLIC_COLLECTIONS = ['industry', 'commodity-category', 'commodity', 'service', 'certification'];

// Forms the website submits. Public can only create; reading stays admin-only.
const PUBLIC_FORMS = ['quote-request', 'contact-message'];

export const PUBLIC_ACTIONS = [
  ...PUBLIC_SINGLE_TYPES.map((n) => `api::${n}.${n}.find`),
  ...PUBLIC_COLLECTIONS.flatMap((n) => [`api::${n}.${n}.find`, `api::${n}.${n}.findOne`]),
  ...PUBLIC_FORMS.map((n) => `api::${n}.${n}.create`),
];

/**
 * Grants the Public role the actions above. Only adds what is missing, so
 * permissions an admin changes later in the panel are left alone.
 */
export async function grantPublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) {
    strapi.log.warn('[petropia] Public role not found; skipping permission setup.');
    return;
  }

  const existing = await strapi.db.query('plugin::users-permissions.permission').findMany({
    where: { role: publicRole.id, action: { $in: PUBLIC_ACTIONS } },
    select: ['action'],
  });
  const have = new Set(existing.map((p: { action: string }) => p.action));
  const missing = PUBLIC_ACTIONS.filter((a) => !have.has(a));

  for (const action of missing) {
    await strapi.db
      .query('plugin::users-permissions.permission')
      .create({ data: { action, role: publicRole.id } });
  }
  if (missing.length) strapi.log.info(`[petropia] Granted ${missing.length} public permissions.`);
}
