"use client";

import { useActionState } from "react";
import { Phone } from "lucide-react";
import type { Booking } from "@/db/schema";
import type { ActionState } from "@/lib/admin-actions";
import { Spinner } from "@/components/ui/form";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { DeleteButton } from "./RowActions";
import { tripLabel } from "@/lib/booking";
import { cn, telHref, whatsappHref } from "@/lib/format";

const STATUS_STYLE: Record<string, string> = {
  new: "bg-saffron-100 text-saffron-800",
  contacted: "bg-sky-100 text-sky-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  completed: "bg-ink-100 text-ink-700",
  cancelled: "bg-red-100 text-red-700",
};

export function BookingCard({
  booking: b,
  statuses,
  update,
  remove,
}: {
  booking: Omit<Booking, "createdAt" | "updatedAt"> & { createdAt: string };
  statuses: readonly string[];
  update: (state: ActionState, form: FormData) => Promise<ActionState>;
  remove: () => Promise<void>;
}) {
  const [state, action, pending] = useActionState(update, undefined);
  const ref = `GK-${String(b.id).padStart(6, "0")}`;
  const details: Array<[string, string]> = (
    [
      ["Trip", b.kind === "contact" ? `Message · ${tripLabel(b.tripType)}` : tripLabel(b.tripType)],
      ["Package", b.packageRef],
      ["Pickup", b.pickup],
      ["Drop", b.drop],
      ["Date", [b.travelDate, b.travelTime].filter(Boolean).join(" ")],
      ["Return", b.returnDate],
      ["Vehicle", b.vehicle],
      ["Passengers", b.passengers ? String(b.passengers) : ""],
      ["Email", b.email],
    ] as Array<[string, string]>
  ).filter(([, v]) => v);
  const wa = whatsappHref(b.phone, `Hi ${b.name}, this is GK Tours & Travels regarding your request ${ref}.`);
  const tel = telHref(b.phone);

  return (
    <article className="rounded-2xl border border-ink-100 bg-white p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-ink-500">
            {ref} · {b.createdAt}
          </p>
          <h3 className="mt-0.5 font-sans text-lg font-bold text-ink-950">{b.name}</h3>
          <p className="text-sm text-ink-600">{b.phone}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold capitalize", STATUS_STYLE[b.status])}>{b.status}</span>
          {tel && (
            <a href={tel} className="grid size-9 place-items-center rounded-full border border-ink-200 text-ink-800 hover:border-ink-900" aria-label={`Call ${b.name}`}>
              <Phone className="size-4" />
            </a>
          )}
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-full border border-ink-200 text-whatsapp hover:border-whatsapp" aria-label={`WhatsApp ${b.name}`}>
              <WhatsAppIcon className="size-4.5" />
            </a>
          )}
          <DeleteButton compact action={remove} confirmText={`Delete request ${ref}? This cannot be undone.`} />
        </div>
      </header>

      <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {details.map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs text-ink-500">{k}</dt>
            <dd className="font-medium break-words text-ink-900">{v}</dd>
          </div>
        ))}
      </dl>
      {b.message && <p className="mt-4 rounded-xl bg-sand-50 p-3 text-sm whitespace-pre-line text-ink-800">{b.message}</p>}

      <form action={action} className="mt-4 flex flex-col gap-3 border-t border-ink-100 pt-4 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-1 text-xs font-semibold text-ink-600">
          Status
          <select name="status" defaultValue={b.status} className="h-10 rounded-xl border border-ink-200 px-3 text-sm font-medium capitalize text-ink-900">
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-1 flex-col gap-1 text-xs font-semibold text-ink-600">
          Internal notes
          <input name="adminNotes" defaultValue={b.adminNotes} maxLength={2000} placeholder="Quoted fare, driver assigned…" className="h-10 rounded-xl border border-ink-200 px-3 text-sm text-ink-900" />
        </label>
        <button type="submit" disabled={pending} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 text-sm font-semibold text-white disabled:opacity-60">
          {pending && <Spinner />} Update
        </button>
        {state?.success && !pending && <span className="text-xs font-semibold text-emerald-700">Saved</span>}
        {state?.error && <span className="text-xs font-semibold text-red-600">{state.error}</span>}
      </form>
    </article>
  );
}
