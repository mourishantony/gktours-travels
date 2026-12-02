import { asc } from "drizzle-orm";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { AdminPageHeader, EmptyState, Flash } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { deleteTestimonial, toggleContentActive } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";

export const metadata = { title: "Testimonials" };

export default async function TestimonialsAdminPage({ searchParams }: PageProps<"/admin/testimonials">) {
  const sp = await searchParams;
  const rows = await db.select().from(testimonials).orderBy(asc(testimonials.sortOrder), asc(testimonials.id));
  return (
    <>
      <AdminPageHeader title="Testimonials" description="Google and customer reviews. Set GK's Google rating and links in Settings → Google reviews." newHref={adminHref("/testimonials/new")} newLabel="Add testimonial" />
      <Flash searchParams={sp} />
      {rows.length === 0 ? (
        <EmptyState>No testimonials yet. Add genuine reviews from GK Tours &amp; Travels customers as you receive them.</EmptyState>
      ) : (
        <ul className="space-y-3">
          {rows.map((t) => (
            <li key={t.id} className="flex items-start justify-between gap-4 rounded-2xl border border-ink-100 bg-white p-4">
              <div className="min-w-0">
                <p className="font-semibold text-ink-950">
                  {t.name} {t.rating ? <span className="text-sm text-saffron-600">· {t.rating}★</span> : null}
                  <span className="ml-2 rounded-full bg-ink-50 px-2 py-0.5 text-xs font-semibold text-ink-600">{t.source === "google" ? "Google" : "Direct"}</span>
                </p>
                <p className="mt-1 line-clamp-2 text-sm text-ink-500">{t.text}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <ToggleActiveButton active={t.active} action={toggleContentActive.bind(null, "testimonials", t.id)} />
                <EditLink href={adminHref(`/testimonials/${t.id}`)} />
                <DeleteButton compact action={deleteTestimonial.bind(null, t.id)} confirmText={`Delete review by ${t.name}?`} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
