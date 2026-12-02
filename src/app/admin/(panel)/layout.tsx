import type { Metadata } from "next";
import { count, eq } from "drizzle-orm";
import { ExternalLink, LogOut } from "lucide-react";
import { AdminNav } from "@/components/admin/AdminNav";
import { db } from "@/db";
import { bookings } from "@/db/schema";
import { logout } from "@/actions/admin/auth";
import { adminHref } from "@/lib/admin-path";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · GK Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const [{ n: newBookings }] = await db.select({ n: count() }).from(bookings).where(eq(bookings.status, "new"));
  const base = adminHref();

  const items = [
    { key: "dashboard", href: base, label: "Dashboard" },
    { key: "bookings", href: adminHref("/bookings"), label: "Booking requests", badge: newBookings },
    { key: "vehicles", href: adminHref("/vehicles"), label: "Vehicles & tariff" },
    { key: "drops", href: adminHref("/drops"), label: "One-way drops" },
    { key: "categories", href: adminHref("/categories"), label: "Tour categories" },
    { key: "tours", href: adminHref("/tours"), label: "Tour & temple packages" },
    { key: "offers", href: adminHref("/offers"), label: "Offers" },
    { key: "gallery", href: adminHref("/gallery"), label: "Gallery" },
    { key: "faqs", href: adminHref("/faqs"), label: "FAQs" },
    { key: "testimonials", href: adminHref("/testimonials"), label: "Testimonials" },
    { key: "settings", href: adminHref("/settings"), label: "Settings" },
  ];

  return (
    <div className="min-h-svh bg-ink-50/60 lg:flex">
      <AdminNav
        items={items}
        base={base}
        footer={
          <div className="space-y-1 px-1">
            <p className="truncate px-2 pb-2 text-xs text-ink-400" title={admin.email}>
              {admin.email}
            </p>
            <a href="/" target="_blank" rel="noopener" className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-ink-300 hover:bg-white/5 hover:text-white">
              <ExternalLink className="size-4" aria-hidden="true" /> View website
            </a>
            <form action={logout}>
              <button type="submit" className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-ink-300 hover:bg-white/5 hover:text-white">
                <LogOut className="size-4" aria-hidden="true" /> Sign out
              </button>
            </form>
          </div>
        }
      />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}
