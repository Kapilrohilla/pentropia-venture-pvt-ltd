import "server-only";
import { cacheLife, cacheTag } from "next/cache";

export const STRAPI_URL = (process.env.STRAPI_URL ?? "http://localhost:1337").replace(/\/$/, "");

/** Every cached CMS read carries this tag; /api/revalidate clears it. */
export const CMS_TAG = "cms";

// ---------------------------------------------------------------- types
export type IconName =
  | "globe" | "ship" | "box" | "building" | "shield" | "clock" | "tag" | "users" | "handshake"
  | "target" | "eye" | "heart" | "leaf" | "cube" | "crane" | "factory" | "cart" | "flask"
  | "certificate" | "scale" | "lock" | "award" | "bolt" | "headset" | "truck" | "plane" | "warehouse";

export type Media = {
  url: string;
  alternativeText: string | null;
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
  documentId: string;
  name: string;
  slug: string;
  description: string | null;
  image: Media | null;
  order: number | null;
};

export type CommodityCategory = {
  documentId: string;
  name: string;
  slug: string;
  order: number | null;
  commodities: Commodity[];
};

export type Service = {
  documentId: string;
  title: string;
  slug: string;
  summary: string | null;
  image: Media | null;
  icon: IconName | null;
  order: number | null;
};

export type Industry = { documentId: string; name: string; slug: string; icon: IconName | null; order: number | null };
export type Certification = { documentId: string; title: string; image: Media | null; document: Media | null; order: number | null };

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

// ---------------------------------------------------------------- fetch
async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${STRAPI_URL}/api/${path}`, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`Strapi request failed: ${res.status} ${res.statusText} for /api/${path}`);
  }
  const json = (await res.json()) as { data: T };
  return json.data;
}

/** Cached CMS read. Content edits appear within about a minute, or at once via /api/revalidate. */
async function cms<T>(path: string): Promise<T> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CMS_TAG);
  return request<T>(path);
}

const HERO = "populate[hero][populate]=backgroundImage";
const CTA = "populate[cta][populate]=*";
const SEO = "populate[seo][populate]=shareImage";

export const getGlobal = () =>
  cms<Global>("global?populate[logo]=true&populate[socialLinks]=true&populate[stats]=true&populate[defaultSeo][populate]=shareImage");

export const getHomePage = () =>
  cms<HomePage>(
    "home-page?populate[heroImage]=true&populate[heroButtons]=true&populate[featuredCommodities][populate]=image&populate[whyPartnerFeatures]=true&populate[cta][populate]=*&" + SEO,
  );

export const getAboutPage = () => cms<AboutPage>(`about-page?${HERO}&populate[images]=true&populate[principles]=true&${SEO}`);
export const getServicesPage = () => cms<SimplePage>(`services-page?${HERO}&${CTA}&${SEO}`);
export const getCommoditiesPage = () => cms<SimplePage>(`commodities-page?${HERO}&${CTA}&${SEO}`);
export const getNetworkPage = () =>
  cms<NetworkPage>(`network-page?${HERO}&populate[mapImage]=true&populate[stats]=true&populate[regions]=true&${SEO}`);
export const getCertificationsPage = () => cms<CertificationsPage>(`certifications-page?${HERO}&populate[highlights]=true&${SEO}`);
export const getContactPage = () => cms<ContactPage>(`contact-page?${HERO}&${SEO}`);
export const getQuotePage = () =>
  cms<QuotePage>(`quote-page?${HERO}&populate[illustration]=true&populate[highlights]=true&${SEO}`);

export const getIndustries = () => cms<Industry[]>("industries?sort=order:asc&pagination[pageSize]=100");
export const getServices = () => cms<Service[]>("services?sort=order:asc&populate=image&pagination[pageSize]=100");
export const getCertifications = () =>
  cms<Certification[]>("certifications?sort=order:asc&populate[image]=true&populate[document]=true&pagination[pageSize]=100");
export const getCommodityCategories = () =>
  cms<CommodityCategory[]>(
    "commodity-categories?sort=order:asc&populate[commodities][sort]=order:asc&populate[commodities][populate]=image&pagination[pageSize]=100",
  );

// ---------------------------------------------------------------- forms
/** Creates a form entry (quote request or contact message). Not cached. */
export async function createEntry(collection: "quote-requests" | "contact-messages", data: Record<string, string>) {
  const res = await fetch(`${STRAPI_URL}/api/${collection}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ data }),
    cache: "no-store",
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    throw new Error(body?.error?.message ?? `Strapi returned ${res.status}`);
  }
}
