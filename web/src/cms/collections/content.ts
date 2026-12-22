import type { CollectionConfig, Field } from "payload";
import { contentAccess } from "../access";
import { icon, image, order, slug } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** Shared setup: drafts, public read of published entries, instant site refresh. */
const content = (config: { slug: string; title: string; columns: string[]; fields: Field[]; plural?: string }): CollectionConfig => ({
  slug: config.slug,
  ...(config.plural ? { labels: { singular: config.plural.replace(/ies$/, "y"), plural: config.plural } } : {}),
  admin: { group: "Content", useAsTitle: config.title, defaultColumns: [config.title, ...config.columns, "_status"] },
  defaultSort: "order",
  access: contentAccess,
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: config.fields,
});

export const CommodityCategories = content({
  slug: "commodity-categories",
  title: "name",
  columns: ["order"],
  fields: [
    { name: "name", type: "text", required: true },
    slug("name"),
    order,
    { name: "commodities", type: "join", collection: "commodities", on: "category", defaultSort: "order" },
  ],
});

export const Commodities = content({
  slug: "commodities",
  title: "name",
  plural: "Commodities",
  columns: ["category", "order"],
  fields: [
    { name: "name", type: "text", required: true },
    slug("name"),
    { name: "description", type: "textarea" },
    image("image"),
    { name: "category", type: "relationship", relationTo: "commodity-categories", index: true },
    order,
  ],
});

export const Services = content({
  slug: "services",
  title: "title",
  columns: ["order"],
  fields: [
    { name: "title", type: "text", required: true },
    slug("title"),
    { name: "summary", type: "textarea" },
    { name: "description", type: "richText" },
    image("image"),
    icon,
    order,
  ],
});

export const Industries = content({
  slug: "industries",
  title: "name",
  plural: "Industries",
  columns: ["icon", "order"],
  fields: [{ name: "name", type: "text", required: true }, slug("name"), icon, order],
});

export const Certifications = content({
  slug: "certifications",
  title: "title",
  columns: ["order"],
  fields: [
    { name: "title", type: "text", required: true },
    image("image"),
    { name: "document", type: "upload", relationTo: "media", admin: { description: "PDF or image visitors can open." } },
    order,
  ],
});
