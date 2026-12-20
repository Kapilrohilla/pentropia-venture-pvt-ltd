import { STRAPI_URL, type Media } from "./strapi";

export type ImageSource = { src: string; alt: string; width?: number; height?: number };

/**
 * Photos from the approved Stitch design. They stand in until an image is
 * uploaded for the same slot in Strapi, so the site never shows an empty frame.
 */
export const FALLBACK = {
  heroHome: { src: "/images/hero-home.jpg", alt: "Container ship, cargo plane and truck at a port at sunset" },
  banner: { src: "/images/banner-port.jpg", alt: "International shipping port at twilight" },
  ctaHome: { src: "/images/banner-port.jpg", alt: "Shipping port at night" },
  aboutHandshake: { src: "/images/about-handshake.jpg", alt: "Business partners shaking hands" },
  aboutShip: { src: "/images/about-ship.jpg", alt: "Container ship at sea" },
  networkMap: { src: "/images/network-map.jpg", alt: "World map of trade routes glowing at night" },
  quoteGlobe: { src: "/images/quote-globe.png", alt: "Globe with a cargo plane, container ship and truck" },
  certificate: { src: "/images/certificate-placeholder.jpg", alt: "Framed certificate (placeholder image)" },
} satisfies Record<string, ImageSource>;

const COMMODITY_FALLBACK: Record<string, ImageSource> = {
  grains: { src: "/images/commodity-grains.jpg", alt: "Sacks of grain" },
  rice: { src: "/images/commodity-grains.jpg", alt: "Sacks of grain" },
  "pulses-and-legumes": { src: "/images/commodity-pulses.jpg", alt: "Pulses and legumes" },
  oilseeds: { src: "/images/commodity-oilseeds.jpg", alt: "Oilseeds and edible oils" },
  spices: { src: "/images/commodity-spices.jpg", alt: "Bowls of spices" },
  "ferrous-metals": { src: "/images/commodity-metals.jpg", alt: "Steel coils and billets" },
  "non-ferrous-metals": { src: "/images/commodity-metals.jpg", alt: "Steel coils and billets" },
  "steel-products": { src: "/images/commodity-steel-pipes.jpg", alt: "Stacked steel pipes" },
  "minerals-and-ores": { src: "/images/commodity-metals.jpg", alt: "Steel coils and billets" },
  cement: { src: "/images/commodity-cement.jpg", alt: "Cement bags on pallets" },
  "steel-tmt-rebar-structures": { src: "/images/commodity-rebar.jpg", alt: "Bundles of steel rebar" },
  "aggregates-and-stones": { src: "/images/commodity-aggregates.jpg", alt: "Gravel and construction aggregates" },
  "bricks-and-blocks": { src: "/images/commodity-construction.jpg", alt: "Construction materials" },
  "building-materials": { src: "/images/commodity-construction.jpg", alt: "Construction materials" },
};

const SERVICE_FALLBACK: Record<string, ImageSource> = {
  "import-and-export": { src: "/images/service-import-export.jpg", alt: "Cargo ship at sea" },
  "sourcing-and-procurement": { src: "/images/commodity-grains.jpg", alt: "Sourced agricultural commodities" },
  "freight-forwarding": { src: "/images/service-freight.jpg", alt: "Container freight loading at port" },
  "customs-clearance": { src: "/images/service-customs.jpg", alt: "Trade compliance and customs documents" },
  "warehousing-and-distribution": { src: "/images/service-warehousing.jpg", alt: "Export warehouse" },
  "logistics-and-supply-chain": { src: "/images/banner-port.jpg", alt: "Container port operating at night" },
};

export function mediaUrl(media: Media): string {
  return media.url.startsWith("http") ? media.url : `${STRAPI_URL}${media.url}`;
}

/** Uploaded Strapi image if there is one, otherwise the fallback. */
export function pickImage(media: Media | null | undefined, fallback: ImageSource | undefined, alt?: string): ImageSource | undefined {
  if (media?.url) {
    return {
      src: mediaUrl(media),
      alt: media.alternativeText || alt || fallback?.alt || "",
      width: media.width ?? undefined,
      height: media.height ?? undefined,
    };
  }
  return fallback;
}

export const commodityImage = (c: { slug: string; name: string; image: Media | null }) =>
  pickImage(c.image, COMMODITY_FALLBACK[c.slug], c.name);

export const serviceImage = (s: { slug: string; title: string; image: Media | null }) =>
  pickImage(s.image, SERVICE_FALLBACK[s.slug], s.title);
