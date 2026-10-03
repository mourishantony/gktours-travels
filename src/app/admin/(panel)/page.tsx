import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { AlertTriangle, ArrowRight, CarFront, FolderTree, Inbox, Map, TicketPercent } from "lucide-react";
import { db } from "@/db";
import { bookings, offers, tourCategories, tours, vehicles } from "@/db/schema";
import { AdminPageHeader, tableWrap, td, th } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { getSettings } from "@/lib/data";
import { tripLabel } from "@/lib/booking";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const n = async (q: Promise<Array<{ n: number }>>) => (await q)[0].n;
  const [newBookings, totalVehicles, totalTours, totalCats, liveOffers, recent, settings] = await Promise.all([
    n(db.select({ n: count() }).from(bookings).where(eq(bookings.status, "new"))),
    n(db.select({ n: count() }).from(vehicles)),
    n(db.select({ n: count() }).from(tours)),
    n(db.select({ n: count() }).from(tourCategories)),
    n(db.select({ n: count() }).from(offers).where(eq(offers.active, true))),
    db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(6),
    getSettings(),
  ]);
  const missing = [!settings.phone && "phone", !settings.whatsapp && "WhatsApp", !settings.email && "email", !settings.address && "address"].filter(Boolean);

  const stats = [
    { label: "New booking requests", value: newBookings, href: adminHref("/bookings?status=new"), icon: Inbox, accent: true },
    { label: "Vehicles", value: totalVehicles, href: adminHref("/vehicles"), icon: CarFront },
    { label: "Tour categories", value: totalCats, href: adminHref("/categories"), icon: FolderTree },
    { label: "Tour & temple routes", value: totalTours, href: adminHref("/tours"), icon: Map },
    { label: "Live offers", value: liveOffers, href: adminHref("/offers"), icon: TicketPercent },
  ];

  return (
    <>
      <AdminPageHeader title="Dashboard" description="Manage packages, tariffs, offers and booking requests. Changes publish to the website instantly." />

      {missing.length > 0 && (
        <Link href={adminHref("/settings")} className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 hover:border-amber-300">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span>
            <strong>Contact details missing:</strong> {missing.join(", ")}. Call and WhatsApp buttons on the website fall back to the contact form until you add them in <u>Settings</u>.
          </span>
        </Link>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map(({ label, value, href, icon: Icon, accent }) => (
          <li key={label}>
            <Link href={href} className={`flex h-full flex-col rounded-2xl border p-5 transition-colors ${accent ? "border-saffron-200 bg-saffron-50 hover:border-saffron-400" : "border-ink-100 bg-white hover:border-ink-300"}`}>
              <Icon className={`size-5 ${accent ? "text-saffron-600" : "text-ink-400"}`} aria-hidden="true" />
              <span className="mt-4 text-3xl font-bold text-ink-950">{value}</span>
              <span className="text-sm text-ink-500">{label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-sans text-lg font-bold text-ink-950">Latest requests</h2>
          <Link href={adminHref("/bookings")} className="inline-flex items-center gap-1 text-sm font-semibold text-ink-700 hover:text-ink-950">
            All requests <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className={tableWrap}>
          <table className="w-full min-w-[40rem] text-sm">
            <thead className="border-b border-ink-100">
              <tr>
                <th className={th}>Ref</th>
                <th className={th}>Customer</th>
                <th className={th}>Trip</th>
                <th className={th}>Date</th>
                <th className={th}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {recent.map((b) => (
                <tr key={b.id}>
                  <td className={`${td} font-mono text-xs`}>GK-{String(b.id).padStart(6, "0")}</td>
                  <td className={td}>
                    <span className="font-semibold text-ink-950">{b.name}</span>
                    <span className="block text-xs text-ink-500">{b.phone}</span>
                  </td>
                  <td className={td}>{b.kind === "contact" ? "Message" : tripLabel(b.tripType)}</td>
                  <td className={td}>{b.travelDate || "—"}</td>
                  <td className={td}>
                    <span className="rounded-full bg-ink-100 px-2.5 py-1 text-xs font-semibold capitalize text-ink-700">{b.status}</span>
                  </td>
                </tr>
              ))}
              {recent.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-ink-500">
                    No requests yet. Bookings from the website appear here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
