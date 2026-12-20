# Petropia Ventures website

Next.js 16 (App Router, Cache Components, Tailwind 4) front end for the Petropia Ventures site. All copy, figures, lists and images come from the Strapi CMS in `../cms`; the photos in `public/images/` are fallbacks used until real images are uploaded in Strapi.

## Run it

Strapi must be running first (it is also needed at build time, because pages are prerendered from its content):

```bash
cd ../cms && npm run develop
```

```bash
cp .env.example .env.local   # then set REVALIDATE_SECRET
npm install
npm run dev                  # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `STRAPI_URL` | Strapi base URL, e.g. `http://localhost:1337` |
| `SITE_URL` | Public URL of this site (used for metadata) |
| `REVALIDATE_SECRET` | Shared secret for the Strapi webhook |

## Pages

`/`, `/about`, `/services`, `/commodities`, `/global-network`, `/certifications`, `/contact`, `/request-a-quote`.

## Content updates

Pages are static and refresh from Strapi at most every minute. To publish edits instantly, add a webhook in Strapi (Settings → Webhooks):

- URL: `https://<your-site>/api/revalidate`
- Header: `Authorization: Bearer <REVALIDATE_SECRET>`
- Events: Entry create/update/delete/publish/unpublish, Media create/update/delete

## Forms

The contact form and the quote form are Server Actions (`src/app/actions.ts`). They validate input, drop bot submissions (hidden `website` field) and create entries in Strapi's **Contact Message** and **Quote Request** collections, where the team can read them and set their status. Strapi does not email anyone by default; add an email provider or a webhook if the team should be notified.

## Swapping placeholders

- **Logo:** upload it to Global settings → logo. Until then a "PV" monogram is shown.
- **Photos:** every hero, card and gallery image can be replaced in Strapi; the files in `public/images/` are only fallbacks.
- **Certificates:** upload the real IEC, ISO, trade licence and GST images (and optional PDFs) in the Certification collection.
- **Address:** set the real address in Global settings, and optionally a Google Maps embed URL on the Contact page.

## Structure

- `src/lib/strapi.ts`: typed, cached data layer (`'use cache'` + `cacheTag('cms')`)
- `src/lib/media.ts`: Strapi media URLs and local fallbacks
- `src/components/`: header, footer, shared UI, commodity tabs, forms
- `src/app/`: one folder per page, plus `api/revalidate`
