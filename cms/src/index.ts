import { defineApp } from '@strapi/strapi';
import { grantPublicPermissions } from './bootstrap/permissions';
import { seedInitialContent } from './bootstrap/seed';

export default defineApp({
  register() {},

  async bootstrap({ strapi }) {
    await grantPublicPermissions(strapi);
    if (process.env.SEED_CONTENT !== 'false') {
      await seedInitialContent(strapi);
    }
  },
});
