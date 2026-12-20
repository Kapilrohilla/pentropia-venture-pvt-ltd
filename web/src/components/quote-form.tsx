"use client";

import { useActionState } from "react";
import { requestQuote, type FormState } from "@/app/actions";
import { FormMessage, Honeypot, SelectField, SubmitButton, TextArea, TextField } from "./form-fields";

const initial: FormState = { status: "idle" };

const QUANTITIES = ["1 Container (20ft / 40ft)", "2 – 5 Containers", "6 – 20 Containers", "Bulk / Vessel Lot", "Not sure yet"];
const ORIGINS = ["India", "UAE", "China", "Other"];
const DESTINATIONS = ["UAE", "Saudi Arabia", "Qatar", "Oman", "United States", "United Kingdom", "Europe", "Africa", "Asia", "Other"];

const opts = (list: string[]) => list.map((v) => ({ value: v, label: v }));

export function QuoteForm({ title, products }: { title: string; products: string[] }) {
  const [state, action] = useActionState(requestQuote, initial);
  return (
    <div className="rounded-md border border-outline-subtle bg-surface-lowest p-6 shadow-sm sm:p-8">
      <h2 className="mb-6 font-display text-headline-md font-semibold">{title}</h2>
      <form action={action} noValidate className="relative flex flex-col gap-4">
        <Honeypot />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField name="fullName" label="Full Name" state={state} required autoComplete="name" maxLength={120} />
          <TextField name="email" label="Email Address" type="email" placeholder="name@company.com" state={state} required autoComplete="email" maxLength={200} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField name="phone" label="Phone Number" type="tel" placeholder="Include country code" state={state} autoComplete="tel" maxLength={30} />
          <TextField name="companyName" label="Company Name" state={state} autoComplete="organization" maxLength={160} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField name="product" label="Product Interested In" state={state} required options={opts([...products, "Other"])} />
          <SelectField name="quantity" label="Quantity" state={state} options={opts(QUANTITIES)} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField name="originCountry" label="Origin Country" state={state} options={opts(ORIGINS)} />
          <SelectField name="destinationCountry" label="Destination Country" state={state} options={opts(DESTINATIONS)} />
        </div>
        <TextArea name="requirements" label="Additional Requirements" state={state} rows={4} placeholder="Grade, packaging, delivery terms, target date…" />
        <FormMessage state={state} />
        <SubmitButton label="Submit Request" pendingLabel="Submitting…" />
      </form>
    </div>
  );
}
