import path from "path";
import type { CollectionConfig } from "payload";
import { isLoggedIn } from "../access";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Media", plural: "Media" },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "alt", type: "text", admin: { description: "Describe the image for people who can't see it." } },
  ],
  upload: {
    // Local development only; production files go to Vercel Blob.
    staticDir: path.resolve(process.cwd(), "media"),
    // SVG is left out on purpose: it can carry scripts.
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "application/pdf"],
  },
};

export const Users: CollectionConfig = {
  slug: "users",
  admin: { useAsTitle: "email" },
  auth: true,
  access: { read: isLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [],
};
