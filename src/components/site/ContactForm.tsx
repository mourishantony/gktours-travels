"use client";

import { useActionState, useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Send } from "lucide-react";
import { submitBooking } from "@/actions/booking";
import { Field, fieldAria, inputClass, Spinner } from "@/components/ui/form";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { readBookingForm, TRIP_TYPES, validateBooking, type FieldErrors, type FormState } from "@/lib/booking";

export function ContactForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitBooking, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const errors: FieldErrors = { ...(state.status === "error" ? state.fieldErrors : {}), ...clientErrors };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const found = validateBooking(readBookingForm(new FormData(e.currentTarget)), "contact");
    setClientErrors(found);
    if (Object.keys(found).length) e.preventDefault();
  }

  if (state.status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-4xl bg-white p-10 text-center shadow-soft" role="status">
        <CheckCircle2 className="size-12 text-saffron-500" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold text-ink-950">Message sent</h3>
        <p className="mt-2 text-ink-600">
          Thanks! Reference <strong>{state.reference}</strong> — we&apos;ll get back to you soon.
        </p>
        {state.whatsappUrl && (
          <a href={state.whatsappUrl} className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-semibold text-white">
            <WhatsAppIcon className="size-5" /> Continue on WhatsApp
          </a>
        )}
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="rounded-4xl bg-white p-6 shadow-soft sm:p-8" aria-label="Contact form">
      <input type="hidden" name="kind" value="contact" />
      <div className="hidden" aria-hidden="true">
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <h3 className="text-2xl font-semibold text-ink-950">Send us a message</h3>
      <p className="mt-1 text-sm text-ink-600">Custom quotes, itinerary help or anything else.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field id="ct-name" label="Your name" required error={errors.name}>
          <input {...fieldAria("ct-name", errors.name)} name="name" autoComplete="name" className={inputClass(!!errors.name)} maxLength={120} />
        </Field>
        <Field id="ct-phone" label="Mobile number" required error={errors.phone}>
          <input {...fieldAria("ct-phone", errors.phone)} name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass(!!errors.phone)} maxLength={16} />
        </Field>
        <Field id="ct-email" label="Email (optional)" error={errors.email}>
          <input {...fieldAria("ct-email", errors.email)} name="email" type="email" autoComplete="email" className={inputClass(!!errors.email)} maxLength={120} />
        </Field>
        <Field id="ct-service" label="Service" required error={errors.tripType}>
          <div className="relative">
            <select {...fieldAria("ct-service", errors.tripType)} name="tripType" defaultValue="" className={inputClass(!!errors.tripType, "appearance-none pr-10")}>
              <option value="" disabled>
                Choose a service
              </option>
              {TRIP_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          </div>
        </Field>
        <Field id="ct-message" label="Message / travel details" required error={errors.message} className="sm:col-span-2">
          <textarea {...fieldAria("ct-message", errors.message)} name="message" rows={4} className={inputClass(!!errors.message, "resize-y")} maxLength={1500} />
        </Field>
      </div>

      {state.status === "error" && !Object.keys(clientErrors).length && (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-900 font-semibold text-white transition-colors hover:bg-ink-800 disabled:opacity-70 sm:w-auto sm:px-8"
      >
        {pending ? <Spinner /> : <Send className="size-4" aria-hidden="true" />}
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
