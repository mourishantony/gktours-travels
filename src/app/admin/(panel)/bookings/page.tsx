import Link from "next/link";
import { and, count, desc, eq, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { BOOKING_STATUSES, bookings, type BookingStatus } from "@/db/schema";
import { AdminPageHeader, EmptyState } from "@/components/admin/AdminPageHeader";
import { BookingCard } from "@/components/admin/BookingCard";
import { deleteBooking, updateBooking } from "@/actions/admin/bookings";
import { adminHref } from "@/lib/admin-path";
import { cn } from "@/lib/format";

export const metadata = { title: "Booking requests" };
const PAGE_SIZE = 25;

export default async function BookingsAdminPage({ searchParams }: PageProps<"/admin/bookings">) {
  const sp = await searchParams;
  const status = BOOKING_STATUSES.includes(sp.status as BookingStatus) ? (sp.status as BookingStatus) : null;
  const kind = sp.kind === "booking" || sp.kind === "contact" ? sp.kind : null;
  const page = Math.max(1, Number(sp.page) || 1);

  const filters: SQL[] = [];
  if (status) filters.push(eq(bookings.status, status));
  if (kind) filters.push(eq(bookings.kind, kind));
  const where = filters.length ? and(...filters) : undefined;

  const [[{ total }], rows] = await Promise.all([
    db.select({ total: count() }).from(bookings).where(where),
    db.select().from(bookings).where(where).orderBy(desc(bookings.createdAt), desc(bookings.id)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const href = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams();
    const merged = { status, kind, page: null as string | null, ...patch };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    const qs = p.toString();
    return adminHref(`/bookings${qs ? `?${qs}` : ""}`);
  };
  const pill = (active: boolean) =>
    cn("rounded-full border px-3 py-1.5 text-xs font-semibold capitalize", active ? "border-ink-900 bg-ink-900 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-ink-400");
  const fmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

  return (
    <>
      <AdminPageHeader title="Booking requests" description="Requests from the booking and contact forms. Call or WhatsApp the customer, then update the status." />
      <div className="mb-5 flex flex-wrap gap-1.5">
        <Link href={href({ status: null })} className={pill(!status)}>
          All
        </Link>
        {BOOKING_STATUSES.map((s) => (
          <Link key={s} href={href({ status: s })} className={pill(status === s)}>
            {s}
          </Link>
        ))}
        <span className="mx-2 w-px bg-ink-200" aria-hidden="true" />
        <Link href={href({ kind: kind === "contact" ? null : "contact" })} className={pill(kind === "contact")}>
          Messages only
        </Link>
      </div>

      {rows.length === 0 ? (
        <EmptyState>No requests here yet.</EmptyState>
      ) : (
        <div className="space-y-4">
          {rows.map(({ createdAt, ...b }) => (
            <BookingCard
              key={b.id}
              booking={{ ...b, createdAt: fmt.format(createdAt) }}
              statuses={BOOKING_STATUSES}
              update={updateBooking.bind(null, b.id)}
              remove={deleteBooking.bind(null, b.id)}
            />
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
          <span className="text-ink-500">
            Page {page} of {pages} · {total} requests
          </span>
          <span className="flex gap-2">
            {page > 1 && (
              <Link href={href({ page: String(page - 1) })} className="rounded-xl border border-ink-200 bg-white px-3 py-2 font-semibold hover:border-ink-900">
                Previous
              </Link>
            )}
            {page < pages && (
              <Link href={href({ page: String(page + 1) })} className="rounded-xl border border-ink-200 bg-white px-3 py-2 font-semibold hover:border-ink-900">
                Next
              </Link>
            )}
          </span>
        </nav>
      )}
    </>
  );
}
