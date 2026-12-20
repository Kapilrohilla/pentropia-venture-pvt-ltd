# Petropia Ventures CMS (Strapi 5)

Self-hosted Strapi Community Edition for the Petropia Ventures website. Free to use; you only pay for hosting.

## Run locally

```bash
cd cms
npm install        # first time only
npm run develop    # admin: http://localhost:1337/admin   API: http://localhost:1337/api
```

The first time you open the admin, it asks you to create the admin account.

Local data lives in SQLite at `.tmp/data.db`, which is git-ignored. Secrets are in `.env`, also git-ignored; `.env.example` lists the variables.

## Content model

| Single types (one entry each) | What it holds |
|---|---|
| Global settings | Name, tagline, logo, email, phone, address, hours, social links, site-wide stats, default SEO |
| Home page | Hero, industries and commodities headings, featured commodities, "Why Partner" features, CTA |
| About page | Hero, heading, body, images, mission/vision/values |
| Services page / Commodities page | Hero, bottom CTA |
| Global network page | Heading, intro, map image, stats, regions |
| Certifications page | Intro, highlight strip |
| Contact page | Hero, form title, map embed URL |
| Request a quote page | Hero, form title, illustration, highlight strip |

| Collections | Notes |
|---|---|
| Industry | Name, icon, order |
| Commodity category, Commodity | Categories hold commodities; commodity has image and description |
| Service | Title, summary, rich description, image, icon |
| Certification | Title, image, optional PDF |
| Quote request, Contact message | Form submissions. The public can create them but not read them. `status` is for your team only |

Icons are a fixed list of names (`globe`, `ship`, `leaf` and so on). The front end maps each name to its icon.

To change the model, edit `scripts/generate-content-types.mjs` and run `node scripts/generate-content-types.mjs`, or use the Content-Type Builder in the admin. The builder edits the same schema files.

## What runs at startup (`src/index.ts`)

- **Public permissions** (`src/bootstrap/permissions.ts`): adds read access for all site content, and create-only access for the two forms. It only adds missing permissions and never removes any.
- **Starter content** (`src/bootstrap/seed.ts`): fills every page and collection with the copy from the approved mockup. It runs only when Global settings is empty. Set `SEED_CONTENT=false` to turn it off.

## Still to do in the admin

- Upload images: logo, hero photos, commodity, service and certificate images.
- Replace the placeholder address ("New Delhi, India") and add social links.

## API examples

```
GET /api/global?populate=*
GET /api/home-page?populate=*
GET /api/commodity-categories?populate=commodities&sort=order
GET /api/services?sort=order&populate=image
POST /api/quote-requests     { "data": { "fullName": "...", "email": "...", ... } }
POST /api/contact-messages   { "data": { "name": "...", "email": "...", "message": "..." } }
```

## Before going live

- Switch to PostgreSQL. Set `DATABASE_CLIENT=postgres` and the `DATABASE_*` variables.
- Use cloud storage for uploads, for example the S3 or Cloudinary upload provider.
- Set `CORS` in `config/middlewares.ts` to allow only the website's domain.
- The two form endpoints are public. Add spam protection, such as a captcha check or rate limiting, before launch.
- Set up email alerts for new quote requests.
