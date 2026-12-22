import "server-only";
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import { CMS_TAG } from "@/cms/cache-tag";
import type * as P from "@/payload-types";

// ---------------------------------------------------------------- types
export type IconName =
  | "globe" | "ship" | "box" | "building" | "shield" | "clock" | "tag" | "users" | "handshake"
  | "target" | "eye" | "heart" | "leaf" | "cube" | "crane" | "factory" | "cart" | "flask"
  | "certificate" | "scale" | "lock" | "award" | "bolt" | "headset" | "truck" | "plane" | "warehouse";

export type Media = {
  url: string;
  alt: string | null;
  width: number | null;
  height: number | null;
};

export type LinkButton = { label: string; url: string; variant: "primary" | "outline" | "dark" | null };
export type Stat = { value: string; label: string; icon: IconName | null };
export type Feature = { title: string; description: string | null; icon: IconName | null };
export type PageHero = { title: string; subtitle: string | null; backgroundImage: Media | null };
export type Cta = { title: string; subtitle: string | null; button: LinkButton | null; backgroundImage: Media | null };
export type Seo = { metaTitle: string | null; metaDescription: string | null; shareImage: Media | null };

export type Global = {
  siteName: string;
  legalName: string | null;
  tagline: string | null;
  logo: Media | null;
  email: string | null;
  secondaryEmail: string | null;
  phone: string | null;
  secondaryPhone: string | null;
  address: string | null;
  workingHours: string | null;
  socialLinks: { platform: string; url: string }[];
  stats: Stat[];
  footerText: string | null;
  defaultSeo: Seo | null;
};

export type Commodity = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: Media | null;
  order: number | null;
};

export type CommodityCategory = {
  id: number;
  name: string;
  slug: string;
  order: number | null;
  commodities: Commodity[];
};

export type Service = {
  id: number;
  title: string;
  slug: string;
  summary: string | null;
  image: Media | null;
  icon: IconName | null;
  order: number | null;
};

export type Industry = { id: number; name: string; slug: string; icon: IconName | null; order: number | null };
export type Certification = { id: number; title: string; image: Media | null; document: Media | null; order: number | null };

export type HomePage = {
  heroTitle: string;
  heroAccent: string | null;
  heroAccentSuffix: string | null;
  heroSubtitle: string | null;
  heroImage: Media | null;
  heroButtons: LinkButton[];
  industriesEyebrow: string | null;
  industriesTitle: string | null;
  commoditiesEyebrow: string | null;
  commoditiesTitle: string | null;
  featuredCommodities: Commodity[];
  whyPartnerTitle: string | null;
  whyPartnerFeatures: Feature[];
  cta: Cta | null;
  seo: Seo | null;
};

export type AboutPage = { hero: PageHero | null; heading: string | null; body: string | null; images: Media[] | null; principles: Feature[]; seo: Seo | null };
export type SimplePage = { hero: PageHero | null; cta: Cta | null; seo: Seo | null };
export type NetworkPage = {
  hero: PageHero | null;
  heading: string | null;
  intro: string | null;
  mapImage: Media | null;
  stats: Stat[];
  regions: { name: string; countries: string | null }[];
  seo: Seo | null;
};
export type CertificationsPage = { hero: PageHero | null; intro: string | null; highlights: Feature[]; seo: Seo | null };
export type ContactPage = { hero: PageHero | null; formTitle: string | null; mapEmbedUrl: string | null; seo: Seo | null };
export type QuotePage = { hero: PageHero | null; formTitle: string | null; illustration: Media | null; highlights: Feature[]; seo: Seo | null };

// ---------------------------------------------------------------- mapping
// Payload leaves empty fields out or null, and types relations as "id or document".
// These helpers turn both into the plain shapes the pages use.
const text = (v: string | null | undefined) => v || null;

function media(v: number | P.Media | null | undefined): Media | null {
  if (!v || typeof v === "number" || !v.url) return null;
  return { url: v.url, alt: text(v.alt), width: v.width ?? null, height: v.height ?? null };
}

const hero = (h: P.AboutPage["hero"]): PageHero => ({
  title: h.title,
  subtitle: text(h.subtitle),
  backgroundImage: media(h.backgroundImage),
});

const seo = (s: P.AboutPage["seo"]): Seo => ({
  metaTitle: text(s?.metaTitle),
  metaDescription: text(s?.metaDescription),
  shareImage: media(s?.shareImage),
});

const features = (list: P.AboutPage["principles"]): Feature[] =>
  (list ?? []).map((f) => ({ title: f.title, description: text(f.description), icon: f.icon ?? null }));

const stats = (list: P.NetworkPage["stats"]): Stat[] =>
  (list ?? []).map((s) => ({ value: s.value, label: s.label, icon: s.icon ?? null }));

function cta(c: P.ServicesPage["cta"]): Cta | null {
  if (!c?.title) return null;
  const b = c.button;
  return {
    title: c.title,
    subtitle: text(c.subtitle),
    button: b?.label && b.url ? { label: b.label, url: b.url, variant: b.variant ?? null } : null,
    backgroundImage: media(c.backgroundImage),
  };
}

const commodity = (c: P.Commodity): Commodity => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  description: text(c.description),
  image: media(c.image),
  order: c.order ?? null,
});

// ---------------------------------------------------------------- reads
/** Marks a read as cached until someone saves in the admin (see cms/revalidate.ts), or for a day at most. */
function cached() {
  cacheLife("days");
  cacheTag(CMS_TAG);
}

/** `overrideAccess: false` applies the public access rules, so drafts never reach the site. */
async function readGlobal<S extends keyof P.Config["globals"]>(slug: S): Promise<P.Config["globals"][S]> {
  const payload = await getPayload({ config });
  const doc = await payload.findGlobal({ slug, depth: 2, overrideAccess: false });
  if (!doc?.id) throw new Error(`"${slug}" has no published content. Run \`npm run seed\`, or publish it in /admin.`);
  return doc as P.Config["globals"][S];
}

async function readAll<S extends "commodity-categories" | "commodities" | "industries" | "services" | "certifications">(
  collection: S,
): Promise<P.Config["collections"][S][]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection,
    depth: 1,
    overrideAccess: false,
    pagination: false,
    sort: ["order", "id"],
  });
  return docs as P.Config["collections"][S][];
}

export async function getGlobal(): Promise<Global> {
  "use cache";
  cached();
  const g = await readGlobal("site-settings");
  return {
    siteName: g.siteName,
    legalName: text(g.legalName),
    tagline: text(g.tagline),
    logo: media(g.logo),
    email: text(g.email),
    secondaryEmail: text(g.secondaryEmail),
    phone: text(g.phone),
    secondaryPhone: text(g.secondaryPhone),
    address: text(g.address),
    workingHours: text(g.workingHours),
    socialLinks: (g.socialLinks ?? []).map((s) => ({ platform: s.platform, url: s.url })),
    stats: stats(g.stats),
    footerText: text(g.footerText),
    defaultSeo: seo(g.defaultSeo),
  };
}

export async function getHomePage(): Promise<HomePage> {
  "use cache";
  cached();
  const p = await readGlobal("home-page");
  return {
    heroTitle: p.heroTitle,
    heroAccent: text(p.heroAccent),
    heroAccentSuffix: text(p.heroAccentSuffix),
    heroSubtitle: text(p.heroSubtitle),
    heroImage: media(p.heroImage),
    heroButtons: (p.heroButtons ?? []).map((b) => ({ label: b.label, url: b.url, variant: b.variant ?? null })),
    industriesEyebrow: text(p.industriesEyebrow),
    industriesTitle: text(p.industriesTitle),
    commoditiesEyebrow: text(p.commoditiesEyebrow),
    commoditiesTitle: text(p.commoditiesTitle),
    featuredCommodities: (p.featuredCommodities ?? []).filter((c) => typeof c !== "number").map(commodity),
    whyPartnerTitle: text(p.whyPartnerTitle),
    whyPartnerFeatures: features(p.whyPartnerFeatures),
    cta: cta(p.cta),
    seo: seo(p.seo),
  };
}

export async function getAboutPage(): Promise<AboutPage> {
  "use cache";
  cached();
  const p = await readGlobal("about-page");
  return {
    hero: hero(p.hero),
    heading: text(p.heading),
    body: text(p.body),
    images: (p.images ?? []).map(media).filter((m) => m !== null),
    principles: features(p.principles),
    seo: seo(p.seo),
  };
}

export async function getServicesPage(): Promise<SimplePage> {
  "use cache";
  cached();
  const p = await readGlobal("services-page");
  return { hero: hero(p.hero), cta: cta(p.cta), seo: seo(p.seo) };
}

export async function getCommoditiesPage(): Promise<SimplePage> {
  "use cache";
  cached();
  const p = await readGlobal("commodities-page");
  return { hero: hero(p.hero), cta: cta(p.cta), seo: seo(p.seo) };
}

export async function getNetworkPage(): Promise<NetworkPage> {
  "use cache";
  cached();
  const p = await readGlobal("network-page");
  return {
    hero: hero(p.hero),
    heading: text(p.heading),
    intro: text(p.intro),
    mapImage: media(p.mapImage),
    stats: stats(p.stats),
    regions: (p.regions ?? []).map((r) => ({ name: r.name, countries: text(r.countries) })),
    seo: seo(p.seo),
  };
}

export async function getCertificationsPage(): Promise<CertificationsPage> {
  "use cache";
  cached();
  const p = await readGlobal("certifications-page");
  return { hero: hero(p.hero), intro: text(p.intro), highlights: features(p.highlights), seo: seo(p.seo) };
}

export async function getContactPage(): Promise<ContactPage> {
  "use cache";
  cached();
  const p = await readGlobal("contact-page");
  return { hero: hero(p.hero), formTitle: text(p.formTitle), mapEmbedUrl: text(p.mapEmbedUrl), seo: seo(p.seo) };
}

export async function getQuotePage(): Promise<QuotePage> {
  "use cache";
  cached();
  const p = await readGlobal("quote-page");
  return {
    hero: hero(p.hero),
    formTitle: text(p.formTitle),
    illustration: media(p.illustration),
    highlights: features(p.highlights),
    seo: seo(p.seo),
  };
}

export async function getIndustries(): Promise<Industry[]> {
  "use cache";
  cached();
  const docs = await readAll("industries");
  return docs.map((d) => ({ id: d.id, name: d.name, slug: d.slug, icon: d.icon ?? null, order: d.order ?? null }));
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cached();
  const docs = await readAll("services");
  return docs.map((d) => ({
    id: d.id,
    title: d.title,
    slug: d.slug,
    summary: text(d.summary),
    image: media(d.image),
    icon: d.icon ?? null,
    order: d.order ?? null,
  }));
}

export async function getCertifications(): Promise<Certification[]> {
  "use cache";
  cached();
  const docs = await readAll("certifications");
  return docs.map((d) => ({
    id: d.id,
    title: d.title,
    image: media(d.image),
    document: media(d.document),
    order: d.order ?? null,
  }));
}

export async function getCommodityCategories(): Promise<CommodityCategory[]> {
  "use cache";
  cached();
  const [categories, commodities] = await Promise.all([readAll("commodity-categories"), readAll("commodities")]);
  const categoryId = (c: P.Commodity) => (typeof c.category === "object" ? c.category?.id : c.category);
  return categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    order: cat.order ?? null,
    commodities: commodities.filter((c) => categoryId(c) === cat.id).map(commodity),
  }));
}
