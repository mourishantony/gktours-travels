"use client";

import { useSearchParams } from "next/navigation";
import { BookingForm, type VehicleOption } from "./BookingForm";

/** Booking form pre-filled from ?vehicle=&trip=&package= (keeps the /book page static). */
export function BookingFormFromQuery({ vehicles }: { vehicles: VehicleOption[] }) {
  const q = useSearchParams();
  const clip = (v: string | null) => (v ?? "").slice(0, 120);
  return (
    <BookingForm
      idPrefix="book"
      vehicles={vehicles}
      defaults={{ vehicle: clip(q.get("vehicle")) || undefined, tripType: clip(q.get("trip")) || undefined, packageRef: clip(q.get("package")) || undefined }}
    />
  );
}
