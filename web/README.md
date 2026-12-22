# Petropia Ventures website

Next.js 16 (App Router, Cache Components, Tailwind 4) site with Payload CMS built in. The site and the admin panel (`/admin`) are one app and one Vercel deployment. Content lives in Neon Postgres and uploads in Vercel Blob; the photos in `public/images/` are fallbacks used until real images are uploaded.

## Run it

Needs Node 22.23.5+, 24.22.3+ or 26.13.1+, and a Postgres database (a free [Neon](https://neon.com) project works).

```bash
cp .env.example .env.local   # then set DATABASE_URL and PAYLOAD_SECRET
npm install
npm run migrate              # creates the tables
npm run seed                 # adds the starter content, once
npm run dev                  # http://localhost:3000, admin at /admin
```

The first visit to `/admin` asks you to create the first user. **Do this before the site is public**, because until then anyone who opens `/admin` can.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon connection string (the pooled one) |
| `PAYLOAD_SECRET` | Signs admin logins; `openssl rand -hex 32` |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token. Empty locally means uploads go to `./media` |
| `SITE_URL` | Public URL of this site (used for metadata) |

## Deploy to Vercel

1. Against the Neon database, run `npm run migrate` and `npm run seed`, then create the first admin user. The build prerenders pages from this content, so it must exist first.
2. Import the repository in Vercel and set the **Root Directory** to `web`.
3. Connect a public Vercel Blob store to the project (this adds `BLOB_READ_WRITE_TOKEN`).
4. Set `DATABASE_URL`, `PAYLOAD_SECRET` and `SITE_URL`, then deploy.

Vercel runs the `vercel-build` script, which applies new migrations before building. Preview deployments do the same, so give them their own Neon branch if they should not touch the live database.

## Changing content types

Fields are defined in `src/cms/`. After a change:

```bash
npm run generate                 # updates types and the admin import map
npm run migrate:create my-change # writes a migration; commit it
npm run migrate
```

## Pages

`/`, `/about`, `/services`, `/commodities`, `/global-network`, `/certifications`, `/contact`, `/request-a-quote`.

## Content updates

Pages are static. Saving anything in the admin refreshes them at once; there is no webhook to set up. Drafts stay hidden until published.

## Forms

The contact form and the quote form are Server Actions (`src/app/actions.ts`). They validate input, drop bot submissions (hidden `website` field) and create entries in **Contact Messages** and **Quote Requests** in the admin, where the team can read them and set their status. The public API can't read or create entries.

No email is sent yet: add a [Payload email adapter](https://payloadcms.com/docs/email/overview) to notify the team and to make "forgot password" work.

## Swapping placeholders

- **Logo:** upload it to Global settings → logo. Until then a "PV" monogram is shown.
- **Photos:** every hero, card and gallery image can be replaced in the admin; the files in `public/images/` are only fallbacks.
- **Certificates:** upload the real IEC, ISO, trade licence and GST images (and optional PDFs) in Certifications.
- **Address:** set the real address in Global settings, and optionally a Google Maps embed URL on the Contact page.

## Structure

- `src/payload.config.ts`: Payload setup (database, uploads, collections)
- `src/cms/`: content types, access rules, cache refresh and the seed script
- `src/migrations/`: database migrations
- `src/lib/cms.ts`: typed, cached reads (`'use cache'` + `cacheTag('cms')`)
- `src/lib/media.ts`: local fallback images
- `src/components/`: header, footer, shared UI, commodity tabs, forms
- `src/app/(site)/`: one folder per page
- `src/app/(payload)/`: the admin panel and its API
