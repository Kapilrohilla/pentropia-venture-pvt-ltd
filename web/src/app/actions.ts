"use server";

import config from "@payload-config";
import { getPayload } from "payload";
import type { ContactMessage, QuoteRequest } from "@/payload-types";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d\s-]{6,30}$/;

function read(form: FormData, fields: readonly string[]) {
  const values: Record<string, string> = {};
  for (const f of fields) values[f] = String(form.get(f) ?? "").trim();
  return values;
}

function check(values: Record<string, string>, rules: Record<string, { required?: boolean; max: number; email?: boolean; phone?: boolean; label: string }>) {
  const errors: Record<string, string> = {};
  for (const [field, rule] of Object.entries(rules)) {
    const v = values[field];
    if (rule.required && !v) errors[field] = `Please enter your ${rule.label.toLowerCase()}.`;
    else if (v && v.length > rule.max) errors[field] = `${rule.label} is too long (${rule.max} characters at most).`;
    else if (v && rule.email && !EMAIL.test(v)) errors[field] = "Please enter a valid email address, like name@company.com.";
    else if (v && rule.phone && !PHONE.test(v)) errors[field] = "Please enter a valid phone number, including the country code.";
  }
  return errors;
}

/** Bots fill every field; people never see this one. */
const isBot = (form: FormData) => String(form.get("website") ?? "").length > 0;

/** Leaves empty optional fields out, so they are stored as empty rather than "". */
const filled = (values: Record<string, string>) => Object.fromEntries(Object.entries(values).filter(([, v]) => v));

const CONTACT_FIELDS = ["name", "email", "phone", "subject", "message"] as const;

export async function sendContactMessage(_prev: FormState, form: FormData): Promise<FormState> {
  const values = read(form, CONTACT_FIELDS);
  if (isBot(form)) return { status: "success", message: "Thank you. Your message has been sent." };

  const errors = check(values, {
    name: { required: true, max: 120, label: "Name" },
    email: { required: true, max: 200, email: true, label: "Email" },
    phone: { max: 30, phone: true, label: "Phone number" },
    subject: { max: 200, label: "Subject" },
    message: { required: true, max: 3000, label: "Message" },
  });
  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  try {
    const payload = await getPayload({ config });
    await payload.create({ collection: "contact-messages", data: filled(values) as Omit<ContactMessage, "id" | "createdAt" | "updatedAt"> });
    return { status: "success", message: "Thank you. Your message has been sent, and our team will get back to you shortly." };
  } catch (err) {
    console.error("[contact] could not save message", err);
    return {
      status: "error",
      message: "We couldn't send your message just now. Please try again, or email info@petropiaventures.com.",
      values,
    };
  }
}

const QUOTE_FIELDS = [
  "fullName", "email", "phone", "companyName", "product", "quantity", "originCountry", "destinationCountry", "requirements",
] as const;

export async function requestQuote(_prev: FormState, form: FormData): Promise<FormState> {
  const values = read(form, QUOTE_FIELDS);
  if (isBot(form)) return { status: "success", message: "Thank you. Your quote request has been received." };

  const errors = check(values, {
    fullName: { required: true, max: 120, label: "Full name" },
    email: { required: true, max: 200, email: true, label: "Email address" },
    phone: { max: 30, phone: true, label: "Phone number" },
    companyName: { max: 160, label: "Company name" },
    product: { required: true, max: 160, label: "Product" },
    quantity: { max: 80, label: "Quantity" },
    originCountry: { max: 80, label: "Origin country" },
    destinationCountry: { max: 80, label: "Destination country" },
    requirements: { max: 3000, label: "Requirements" },
  });
  if (!values.product) errors.product = "Please choose the product you're interested in.";
  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  try {
    const payload = await getPayload({ config });
    await payload.create({ collection: "quote-requests", data: filled(values) as Omit<QuoteRequest, "id" | "createdAt" | "updatedAt"> });
    return {
      status: "success",
      message: "Thank you. Your quote request has been received, and our team will get back to you shortly.",
    };
  } catch (err) {
    console.error("[quote] could not save request", err);
    return {
      status: "error",
      message: "We couldn't submit your request just now. Please try again, or email info@petropiaventures.com.",
      values,
    };
  }
}
