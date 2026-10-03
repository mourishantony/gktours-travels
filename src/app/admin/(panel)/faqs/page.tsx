import { asc } from "drizzle-orm";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { AdminPageHeader, EmptyState, Flash } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { deleteFaq, toggleContentActive } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";

export const metadata = { title: "FAQs" };

export default async function FaqsAdminPage({ searchParams }: PageProps<"/admin/faqs">) {
  const sp = await searchParams;
  const rows = await db.select().from(faqs).orderBy(asc(faqs.sortOrder), asc(faqs.id));
  return (
    <>
      <AdminPageHeader title="FAQs" description="Questions shown in the homepage FAQ (also published as FAQ structured data for search engines)." newHref={adminHref("/faqs/new")} newLabel="Add FAQ" />
      <Flash searchParams={sp} />
      {rows.length === 0 ? (
        <EmptyState>No FAQs yet.</EmptyState>
      ) : (
        <ul className="space-y-3">
          {rows.map((f) => (
            <li key={f.id} className="flex items-start justify-between gap-4 rounded-2xl border border-ink-100 bg-white p-4">
              <div className="min-w-0">
                <p className="font-semibold text-ink-950">{f.question}</p>
                <p className="mt-1 line-clamp-2 text-sm text-ink-500">{f.answer}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <ToggleActiveButton active={f.active} action={toggleContentActive.bind(null, "faqs", f.id)} />
                <EditLink href={adminHref(`/faqs/${f.id}`)} />
                <DeleteButton compact action={deleteFaq.bind(null, f.id)} confirmText="Delete this FAQ?" />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
