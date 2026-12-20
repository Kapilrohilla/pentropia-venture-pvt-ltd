import type { Metadata } from "next";
import type { Seo } from "./strapi";
import { mediaUrl } from "./media";

/** Page metadata from the page's SEO component, with a plain title as fallback. */
export function pageMetadata(seo: Seo | null | undefined, title: string, description?: string | null): Metadata {
  return {
    title: seo?.metaTitle ?? title,
    description: seo?.metaDescription ?? description ?? undefined,
    openGraph: seo?.shareImage ? { images: [mediaUrl(seo.shareImage)] } : undefined,
  };
}
