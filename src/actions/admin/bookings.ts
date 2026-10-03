"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { BOOKING_STATUSES, bookings, type BookingStatus } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { parseId, type ActionState } from "@/lib/admin-actions";

export async function updateBooking(id: number, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const status = String(form.get("status") ?? "");
  if (!BOOKING_STATUSES.includes(status as BookingStatus)) return { error: "Choose a valid status." };
  const adminNotes = String(form.get("adminNotes") ?? "").trim().slice(0, 2000);
  await db
    .update(bookings)
    .set({ status: status as BookingStatus, adminNotes, updatedAt: new Date() })
    .where(eq(bookings.id, parseId(id)));
  revalidatePath("/admin", "layout");
  return { success: "Saved" };
}

export async function deleteBooking(id: number) {
  await requireAdmin();
  await db.delete(bookings).where(eq(bookings.id, parseId(id)));
  revalidatePath("/admin", "layout");
}
