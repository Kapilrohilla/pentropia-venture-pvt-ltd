"use client";

import { useFormStatus } from "react-dom";
import { CircleCheck, CircleAlert, ChevronDown, LoaderCircle } from "lucide-react";
import type { FormState } from "@/app/actions";

const CONTROL =
  "w-full rounded-ctl border bg-surface px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/80 outline-none transition-[border-color,box-shadow] duration-150 focus:border-secondary focus:ring-2 focus:ring-secondary/30 aria-[invalid=true]:border-error";

type Common = { name: string; label: string; state: FormState; required?: boolean };

function FieldError({ name, state }: { name: string; state: FormState }) {
  const msg = state.errors?.[name];
  if (!msg) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 text-body-sm text-error">
      {msg}
    </p>
  );
}

function FieldLabel({ name, label, required }: { name: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={name} className="mb-1.5 block text-label-md font-semibold text-on-surface">
      {label}
      {required && (
        <>
          <span aria-hidden="true" className="text-secondary-dark"> *</span>
          <span className="sr-only"> (required)</span>
        </>
      )}
    </label>
  );
}

function aria(name: string, state: FormState) {
  const invalid = Boolean(state.errors?.[name]);
  return { "aria-invalid": invalid, "aria-describedby": invalid ? `${name}-error` : undefined };
}

export function TextField({
  name, label, state, required, type = "text", autoComplete, maxLength, placeholder,
}: Common & { type?: "text" | "email" | "tel"; autoComplete?: string; maxLength?: number; placeholder?: string }) {
  return (
    <div>
      <FieldLabel name={name} label={label} required={required} />
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        defaultValue={state.values?.[name] ?? ""}
        className={`${CONTROL} border-outline-subtle`}
        {...aria(name, state)}
      />
      <FieldError name={name} state={state} />
    </div>
  );
}

export function TextArea({
  name, label, state, required, rows = 5, maxLength = 3000, placeholder,
}: Common & { rows?: number; maxLength?: number; placeholder?: string }) {
  return (
    <div>
      <FieldLabel name={name} label={label} required={required} />
      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        defaultValue={state.values?.[name] ?? ""}
        className={`${CONTROL} resize-y border-outline-subtle`}
        {...aria(name, state)}
      />
      <FieldError name={name} state={state} />
    </div>
  );
}

export function SelectField({ name, label, state, required, options }: Common & { options: { value: string; label: string }[] }) {
  return (
    <div>
      <FieldLabel name={name} label={label} required={required} />
      <div className="relative">
        <select
          id={name}
          name={name}
          required={required}
          defaultValue={state.values?.[name] ?? ""}
          className={`${CONTROL} appearance-none border-outline-subtle pr-10 [&:has(option[value='']:checked)]:text-on-surface-variant`}
          {...aria(name, state)}
        >
          <option value="" disabled={required}>
            Select…
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
      </div>
      <FieldError name={name} state={state} />
    </div>
  );
}

/** Off-screen field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-ctl bg-secondary px-8 py-3.5 text-label-lg font-semibold uppercase tracking-wider text-on-secondary transition-colors duration-150 hover:bg-secondary-light disabled:cursor-wait disabled:opacity-80"
    >
      {pending && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
      {pending ? pendingLabel : label}
    </button>
  );
}

export function FormMessage({ state }: { state: FormState }) {
  if (state.status === "idle" || !state.message) return null;
  const ok = state.status === "success";
  return (
    <p
      role={ok ? "status" : "alert"}
      className={`flex items-start gap-2 rounded-ctl border px-4 py-3 text-body-md ${
        ok ? "border-success/30 bg-success/5 text-success" : "border-error/30 bg-error/5 text-error"
      }`}
    >
      {ok ? <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" /> : <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />}
      {state.message}
    </p>
  );
}
