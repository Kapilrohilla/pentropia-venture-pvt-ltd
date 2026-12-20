"use client";

import { useActionState } from "react";
import { sendContactMessage, type FormState } from "@/app/actions";
import { FormMessage, Honeypot, SubmitButton, TextArea, TextField } from "./form-fields";

const initial: FormState = { status: "idle" };

export function ContactForm({ title }: { title: string }) {
  const [state, action] = useActionState(sendContactMessage, initial);
  return (
    <div className="rounded-md border border-outline-subtle bg-surface-lowest p-6 shadow-sm sm:p-8">
      <h2 className="mb-6 font-display text-headline-md font-semibold">{title}</h2>
      <form action={action} noValidate className="relative flex flex-col gap-4">
        <Honeypot />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="name" label="Your Name" state={state} required autoComplete="name" maxLength={120} />
          <TextField name="email" label="Your Email" type="email" placeholder="name@company.com" state={state} required autoComplete="email" maxLength={200} />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="phone" label="Phone Number" type="tel" placeholder="+91 98765 43210" state={state} autoComplete="tel" maxLength={30} />
          <TextField name="subject" label="Subject" state={state} maxLength={200} />
        </div>
        <TextArea name="message" label="Your Message" state={state} required placeholder="How can we help?" />
        <FormMessage state={state} />
        <SubmitButton label="Send Message" pendingLabel="Sending…" />
      </form>
    </div>
  );
}
