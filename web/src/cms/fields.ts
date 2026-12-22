import type { Field, GroupField, SelectField, TextField, UploadField } from "payload";

export const ICONS = [
  "globe", "ship", "box", "building", "shield", "clock", "tag", "users", "handshake", "target", "eye", "heart",
  "leaf", "cube", "crane", "factory", "cart", "flask", "certificate", "scale", "lock", "award", "bolt", "headset",
  "truck", "plane", "warehouse",
] as const;

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const icon: SelectField = { name: "icon", type: "select", options: [...ICONS] };

export const order: Field = {
  name: "order",
  type: "number",
  defaultValue: 0,
  admin: { position: "sidebar", description: "Lower numbers come first." },
};

/** Filled from `source` when left empty. */
export const slug = (source: string): TextField => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description: `Leave empty to create it from the ${source}.` },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        const text = value || data?.[source];
        return typeof text === "string" ? slugify(text) : value;
      },
    ],
  },
});

export const image = (name: string, extra: { hasMany?: boolean } = {}): UploadField =>
  ({
    name,
    type: "upload",
    relationTo: "media",
    filterOptions: { mimeType: { contains: "image" } },
    ...extra,
  }) as UploadField;

const linkFields = (required: boolean): Field[] => [
  { name: "label", type: "text", required },
  { name: "url", type: "text", required },
  { name: "variant", type: "select", options: ["primary", "outline", "dark"], defaultValue: "primary" },
];

export const linkButtons = (name: string): Field => ({ name, type: "array", fields: linkFields(true) });

export const features = (name: string): Field => ({
  name,
  type: "array",
  fields: [{ name: "title", type: "text", required: true }, { name: "description", type: "textarea" }, icon],
});

export const stats: Field = {
  name: "stats",
  type: "array",
  fields: [{ name: "value", type: "text", required: true }, { name: "label", type: "text", required: true }, icon],
};

export const hero: GroupField = {
  name: "hero",
  type: "group",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "subtitle", type: "textarea" },
    image("backgroundImage"),
  ],
};

export const cta: GroupField = {
  name: "cta",
  label: "Call to action",
  type: "group",
  admin: { description: "Leave the title empty to hide this section. The button needs both a label and a URL." },
  fields: [
    { name: "title", type: "text" },
    { name: "subtitle", type: "textarea" },
    { name: "button", type: "group", fields: linkFields(false) },
    image("backgroundImage"),
  ],
};

export const seo = (name = "seo"): GroupField => ({
  name,
  label: "SEO",
  type: "group",
  fields: [
    { name: "metaTitle", type: "text", maxLength: 70 },
    { name: "metaDescription", type: "textarea", maxLength: 170 },
    image("shareImage"),
  ],
});
