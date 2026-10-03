"use server";

import { db } from "@/db";
import { bookings } from "@/db/schema";
import { getSettings } from "@/lib/data";
import { bookingSummary, readBookingForm, validateBooking, type BookingValues, type FormState } from "@/lib/booking";
import { whatsappHref } from "@/lib/format";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";

async function whatsappFor(values: BookingValues, reference?: string) {
  const settings = await getSettings();
  return whatsappHref(settings.whatsapp, bookingSummary(values, settings.businessName, reference));
}

/**
 * Public booking / contact request.
 * 1. Stored in the database → appears in Admin → Booking requests.
 * 2. Returns a WhatsApp link pre-filled with the booking details; the booking form
 *    opens it automatically so the request also reaches the business on WhatsApp.
 */
export async function submitBooking(_prev: FormState, form: FormData): Promise<FormState> {
  // Honeypot: real users never fill this hidden field.
  if (String(form.get("company_website") ?? "").length > 0) {
    return { status: "success", reference: "GK-000000", whatsappUrl: null };
  }

  const kind = form.get("kind") === "contact" ? "contact" : "booking";
  const values = readBookingForm(form);
  const fieldErrors = validateBooking(values, kind);
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const ip = await clientIp();
  if (!rateLimit(`booking:${ip}`, 5, 10 * 60 * 1000).ok) {
    return {
      status: "error",
      message: "Too many requests from your network. Please send your booking on WhatsApp instead.",
      whatsappUrl: await whatsappFor(values),
    };
  }

  try {
    const [row] = await db
      .insert(bookings)
      .values({
        kind,
        tripType: values.tripType,
        pickup: values.pickup,
        drop: values.drop,
        travelDate: values.travelDate,
        travelTime: values.travelTime,
        returnDate: values.returnDate,
        vehicle: values.vehicle,
        passengers: values.passengers ? Number(values.passengers) : null,
        packageRef: values.packageRef,
        name: values.name,
        phone: values.phone,
        email: values.email,
        message: values.message,
      })
      .returning({ id: bookings.id });

    const reference = `GK-${String(row.id).padStart(6, "0")}`;
    return { status: "success", reference, whatsappUrl: await whatsappFor(values, reference) };
  } catch (err) {
    console.error("[booking] insert failed", err);
    // Never lose the lead: let the customer send the same details on WhatsApp.
    return {
      status: "error",
      message: "We couldn't save your request right now. Please send it on WhatsApp instead.",
      whatsappUrl: await whatsappFor(values).catch(() => null),
    };
  }
}
