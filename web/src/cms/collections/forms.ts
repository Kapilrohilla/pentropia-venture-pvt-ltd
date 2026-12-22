import type { CollectionConfig, Field } from "payload";
import { isLoggedIn } from "../access";

const text = (name: string, maxLength: number, required = false): Field => ({ name, type: "text", maxLength, required });

const status = (options: string[]): Field => ({
  name: "status",
  type: "select",
  options,
  defaultValue: "new",
  index: true,
  admin: { position: "sidebar" },
});

/**
 * Form entries. The site creates them through its Server Actions, so the public
 * API can neither read nor create them.
 */
const access = { read: isLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn };

export const QuoteRequests: CollectionConfig = {
  slug: "quote-requests",
  admin: {
    group: "Enquiries",
    useAsTitle: "fullName",
    defaultColumns: ["fullName", "companyName", "product", "status", "createdAt"],
  },
  defaultSort: "-createdAt",
  access,
  fields: [
    text("fullName", 120, true),
    { name: "email", type: "email", required: true },
    text("phone", 30),
    text("companyName", 160),
    text("product", 160),
    text("quantity", 80),
    text("originCountry", 80),
    text("destinationCountry", 80),
    { name: "requirements", type: "textarea", maxLength: 3000 },
    status(["new", "contacted", "quoted", "closed"]),
  ],
};

export const ContactMessages: CollectionConfig = {
  slug: "contact-messages",
  admin: {
    group: "Enquiries",
    useAsTitle: "name",
    defaultColumns: ["name", "email", "subject", "status", "createdAt"],
  },
  defaultSort: "-createdAt",
  access,
  fields: [
    text("name", 120, true),
    { name: "email", type: "email", required: true },
    text("phone", 30),
    text("subject", 200),
    { name: "message", type: "textarea", required: true, maxLength: 3000 },
    status(["new", "replied", "closed"]),
  ],
};
