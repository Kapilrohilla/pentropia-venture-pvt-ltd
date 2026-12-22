import type { Field, GlobalConfig } from "payload";
import { isLoggedIn, publishedOrLoggedIn } from "./access";
import { cta, features, hero, image, linkButtons, seo, stats } from "./fields";
import { revalidateGlobal } from "./revalidate";

const single = (slug: string, label: string, fields: Field[], group = "Pages"): GlobalConfig => ({
  slug,
  label,
  admin: { group },
  access: { read: publishedOrLoggedIn, update: isLoggedIn },
  versions: { drafts: true, max: 20 },
  hooks: { afterChange: [revalidateGlobal] },
  fields,
});

export const globals: GlobalConfig[] = [
  single(
    "site-settings",
    "Global settings",
    [
      { name: "siteName", type: "text", required: true },
      { name: "legalName", type: "text" },
      { name: "tagline", type: "text" },
      image("logo"),
      { name: "email", type: "email" },
      { name: "secondaryEmail", type: "email" },
      { name: "phone", type: "text" },
      { name: "secondaryPhone", type: "text" },
      { name: "address", type: "textarea" },
      { name: "workingHours", type: "text" },
      {
        name: "socialLinks",
        type: "array",
        fields: [
          {
            name: "platform",
            type: "select",
            required: true,
            options: ["facebook", "instagram", "linkedin", "x", "youtube", "whatsapp"],
          },
          { name: "url", type: "text", required: true },
        ],
      },
      stats,
      { name: "footerText", type: "textarea" },
      seo("defaultSeo"),
    ],
    "Settings",
  ),
  single("home-page", "Home page", [
    { name: "heroTitle", type: "textarea", required: true },
    { name: "heroAccent", type: "text" },
    { name: "heroAccentSuffix", type: "text" },
    { name: "heroSubtitle", type: "textarea" },
    image("heroImage"),
    linkButtons("heroButtons"),
    { name: "industriesEyebrow", type: "text" },
    { name: "industriesTitle", type: "text" },
    { name: "commoditiesEyebrow", type: "text" },
    { name: "commoditiesTitle", type: "text" },
    { name: "featuredCommodities", type: "relationship", relationTo: "commodities", hasMany: true },
    { name: "whyPartnerTitle", type: "text" },
    features("whyPartnerFeatures"),
    cta,
    seo(),
  ]),
  single("about-page", "About page", [
    hero,
    { name: "heading", type: "text" },
    { name: "body", type: "textarea" },
    image("images", { hasMany: true }),
    features("principles"),
    seo(),
  ]),
  single("services-page", "Services page", [hero, cta, seo()]),
  single("commodities-page", "Commodities page", [hero, cta, seo()]),
  single("network-page", "Global network page", [
    hero,
    { name: "heading", type: "text" },
    { name: "intro", type: "textarea" },
    image("mapImage"),
    stats,
    {
      name: "regions",
      type: "array",
      fields: [{ name: "name", type: "text", required: true }, { name: "countries", type: "textarea" }],
    },
    seo(),
  ]),
  single("certifications-page", "Certifications page", [
    hero,
    { name: "intro", type: "textarea" },
    features("highlights"),
    seo(),
  ]),
  single("contact-page", "Contact page", [
    hero,
    { name: "formTitle", type: "text" },
    { name: "mapEmbedUrl", type: "text" },
    seo(),
  ]),
  single("quote-page", "Request a quote page", [
    hero,
    { name: "formTitle", type: "text" },
    image("illustration"),
    features("highlights"),
    seo(),
  ]),
];
