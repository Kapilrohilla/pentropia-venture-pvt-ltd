import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Certifications, Commodities, CommodityCategories, Industries, Services } from "./cms/collections/content";
import { ContactMessages, QuoteRequests } from "./cms/collections/forms";
import { Media, Users } from "./cms/collections/system";
import { globals } from "./cms/globals";

const dirname = path.dirname(fileURLToPath(import.meta.url));

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. Copy .env.example to .env.local and fill it in.`);
  return value;
}

export default buildConfig({
  secret: required("PAYLOAD_SECRET"),
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: " | Petropia Ventures" },
  },
  collections: [
    CommodityCategories, Commodities, Services, Industries, Certifications,
    QuoteRequests, ContactMessages,
    Media, Users,
  ],
  globals,
  editor: lexicalEditor(),
  graphQL: { disable: true },
  db: postgresAdapter({
    pool: { connectionString: required("DATABASE_URL") },
    migrationDir: path.resolve(dirname, "migrations"),
    // Schema changes always go through migrations, so `next dev` can never alter the Neon database by itself.
    push: false,
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      // Without a token, uploads are stored in ./media (local development).
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // Keeps the database schema the same with and without a token.
      alwaysInsertFields: true,
      // Browser-to-Blob uploads avoid Vercel's 4.5 MB request limit.
      clientUploads: true,
      // Media is public, so serve it straight from Blob.
      collections: { media: { disablePayloadAccessControl: true } },
    }),
  ],
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
});
