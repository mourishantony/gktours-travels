"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Send } from "lucide-react";
import { submitBooking } from "@/actions/booking";
import { Field, fieldAria, inputClass, Spinner } from "@/components/ui/form";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { readBookingForm, TRIP_TYPES, validateBooking, type BookingValues, type FieldErrors, type FormState } from "@/lib/booking";
import { cn } from "@/lib/format";

export type VehicleOption = { name: string; seats: number };

const NEEDS_RETURN = new Set(["outstation-day", "outstation-km", "tour"]);
const REDIRECT_DELAY_MS = 1500;

function localToday() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

const noopSubscribe = () => () => {};
/** Today's date on the client only, so static HTML never carries a stale build-time date. */
const useToday = () => useSyncExternalStore(noopSubscribe, localToday, () => undefined);

export function BookingForm({
  vehicles,
  defaults = {},
  idPrefix = "bk",
  className,
}: {
  vehicles: VehicleOption[];
  defaults?: Partial<BookingValues>;
  idPrefix?: string;
  className?: string;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitBooking, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [tripType, setTripType] = useState(defaults.tripType && TRIP_TYPES.some((t) => t.value === defaults.tripType) ? defaults.tripType : "local");
  const [formKey, setFormKey] = useState(0);
  const [dismissedRef, setDismissedRef] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const minDate = useToday();

  // After the request is saved (admin inbox), hand the same details to WhatsApp.
  useEffect(() => {
    if (state.status !== "success") return;
    successRef.current?.focus();
    const url = state.whatsappUrl;
    if (!url) return;
    const timer = window.setTimeout(() => window.location.assign(url), REDIRECT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  const errors: FieldErrors = { ...(state.status === "error" ? state.fieldErrors : {}), ...clientErrors };
  const serverError = state.status === "error" ? state.message : null;
  const id = (name: string) => `${idPrefix}-${name}`;
  const aria = (name: keyof BookingValues) => ({ ...fieldAria(id(name), errors[name]), name });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const values = readBookingForm(new FormData(e.currentTarget));
    const found = validateBooking(values, "booking");
    setClientErrors(found);
    if (Object.keys(found).length) {
      e.preventDefault();
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  if (state.status === "success" && state.reference !== dismissedRef) {
    return (
      <div ref={successRef} tabIndex={-1} className={cn("rounded-4xl bg-white p-8 text-center shadow-lift outline-none sm:p-10", className)} role="status">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-saffron-100 text-saffron-600">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold text-ink-950">Request received</h3>
        <p className="mt-2 text-ink-600">
          Your reference is <strong className="text-ink-950">{state.reference}</strong>.{" "}
          {state.whatsappUrl
            ? "Opening WhatsApp so you can send us the booking details…"
            : "Our team will call you shortly to confirm the vehicle and fare."}
        </p>
        {state.whatsappUrl && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-whatsapp/10 px-4 py-2 text-sm font-medium text-whatsapp">
            <Spinner /> Redirecting to WhatsApp
          </p>
        )}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {state.whatsappUrl && (
            <a href={state.whatsappUrl} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-semibold text-white">
              <WhatsAppIcon className="size-5" /> Open WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setClientErrors({});
              setDismissedRef(state.reference);
              setFormKey((k) => k + 1);
            }}
            className="inline-flex h-12 items-center justify-center rounded-full border border-ink-200 px-6 font-semibold text-ink-900 hover:border-ink-900"
          >
            New booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      key={formKey}
      ref={formRef}
      action={action}
      onSubmit={onSubmit}
      noValidate
      className={cn("rounded-3xl bg-white p-5 shadow-lift sm:rounded-4xl sm:p-8", className)}
      aria-label="Booking request"
    >
      <input type="hidden" name="kind" value="booking" />
      {defaults.packageRef && <input type="hidden" name="packageRef" value={defaults.packageRef} />}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave empty <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {defaults.packageRef && (
        <p className="mb-5 rounded-2xl bg-saffron-50 px-4 py-3 text-sm text-ink-800">
          Package: <strong>{defaults.packageRef}</strong>
        </p>
      )}

      <fieldset>
        <legend className="text-sm font-semibold text-ink-800">Trip type</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {TRIP_TYPES.map((t) => (
            <label key={t.value} className="flex cursor-pointer sm:inline-flex">
              <input
                type="radio"
                name="tripType"
                value={t.value}
                checked={tripType === t.value}
                onChange={() => setTripType(t.value)}
                className="peer sr-only"
              />
              <span className="flex w-full items-center justify-center rounded-full border border-ink-200 px-3 py-2.5 text-center text-[0.82rem] leading-tight font-medium sm:w-auto sm:px-3.5 sm:py-2 sm:text-sm text-ink-700 transition-all peer-checked:border-ink-900 peer-checked:bg-ink-900 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-saffron-200 hover:border-ink-400">
                {t.label}
              </span>
            </label>
          ))}
        </div>
        {errors.tripType && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.tripType}</p>}
      </fieldset>

      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-4">
        <Field id={id("pickup")} label="Pickup location" required error={errors.pickup} className="col-span-2 sm:col-span-1">
          <input {...aria("pickup")} defaultValue={defaults.pickup} autoComplete="street-address" placeholder="e.g. Gandhipuram, Coimbatore" className={inputClass(!!errors.pickup)} maxLength={120} />
        </Field>
        <Field id={id("drop")} label={tripType === "local" ? "Drop location (optional)" : "Drop location"} required={tripType !== "local"} error={errors.drop} className="col-span-2 sm:col-span-1">
          <input {...aria("drop")} defaultValue={defaults.drop} placeholder={tripType === "airport" ? "Hotel / area" : "e.g. Ooty"} className={inputClass(!!errors.drop)} maxLength={120} />
        </Field>
        <Field id={id("travelDate")} label="Travel date" required error={errors.travelDate}>
          <input {...aria("travelDate")} type="date" min={minDate} defaultValue={defaults.travelDate} className={inputClass(!!errors.travelDate, undefined, true)} />
        </Field>
        <Field id={id("travelTime")} label="Pickup time" required error={errors.travelTime}>
          <input {...aria("travelTime")} type="time" defaultValue={defaults.travelTime} className={inputClass(!!errors.travelTime, undefined, true)} />
        </Field>
        <Field id={id("vehicle")} label="Vehicle" error={errors.vehicle} className="col-span-2 sm:col-span-1">
          <div className="relative">
          <select {...aria("vehicle")} defaultValue={defaults.vehicle ?? ""} className={inputClass(!!errors.vehicle, "appearance-none pr-10")}>
            <option value="">Suggest a vehicle for me</option>
            {vehicles.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name} · {v.seats} seats
              </option>
            ))}
            {defaults.vehicle && !vehicles.some((v) => v.name === defaults.vehicle) && <option value={defaults.vehicle}>{defaults.vehicle}</option>}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          </div>
        </Field>
        {NEEDS_RETURN.has(tripType) && (
          <Field id={id("returnDate")} label="Return (optional)" error={errors.returnDate}>
            <input {...aria("returnDate")} type="date" min={minDate} defaultValue={defaults.returnDate} className={inputClass(!!errors.returnDate, undefined, true)} />
          </Field>
        )}
        <Field id={id("passengers")} label="Passengers" error={errors.passengers} className={NEEDS_RETURN.has(tripType) ? "" : "col-span-2 sm:col-span-1"}>
          <input {...aria("passengers")} type="number" inputMode="numeric" min={1} max={60} defaultValue={defaults.passengers} placeholder="e.g. 4" className={inputClass(!!errors.passengers)} />
        </Field>
      </div>

      <div className="mt-6 grid gap-4 border-t border-dashed border-ink-100 pt-6 sm:grid-cols-2">
        <Field id={id("name")} label="Your name" required error={errors.name}>
          <input {...aria("name")} autoComplete="name" className={inputClass(!!errors.name)} maxLength={120} />
        </Field>
        <Field id={id("phone")} label="Mobile number" required error={errors.phone}>
          <input {...aria("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" className={inputClass(!!errors.phone)} maxLength={16} />
        </Field>
        <Field id={id("email")} label="Email (optional)" error={errors.email} className="sm:col-span-2">
          <input {...aria("email")} type="email" autoComplete="email" className={inputClass(!!errors.email)} maxLength={120} />
        </Field>
        <Field id={id("message")} label="Anything else?" error={errors.message} className="sm:col-span-2">
          <textarea {...aria("message")} rows={3} defaultValue={defaults.message} placeholder="Stops, luggage, child seats, itinerary notes…" className={inputClass(!!errors.message, "resize-y")} maxLength={1500} />
        </Field>
      </div>

      {serverError && !Object.keys(clientErrors).length && (
        <div className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          <p>{serverError}</p>
          {state.status === "error" && state.whatsappUrl && (
            <a href={state.whatsappUrl} className="mt-3 inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-white">
              <WhatsAppIcon className="size-5" /> Send on WhatsApp instead
            </a>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-center text-xs text-ink-500 sm:text-left">We&apos;ll call you to confirm before anything is booked.</p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-saffron-500 px-8 sm:w-auto font-semibold text-ink-950 shadow-glow transition-all hover:-translate-y-0.5 hover:bg-saffron-400 disabled:translate-y-0 disabled:opacity-70"
        >
          {pending ? <Spinner /> : <Send className="size-4" aria-hidden="true" />}
          {pending ? "Sending…" : "Request booking"}
        </button>
      </div>
    </form>
  );
}
