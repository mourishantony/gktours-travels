import { asc } from "drizzle-orm";
import { db } from "@/db";
import { offers } from "@/db/schema";
import { AdminPageHeader, EmptyState, Flash, tableWrap, td, th } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { deleteOffer, toggleContentActive } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";

export const metadata = { title: "Offers" };

export default async function OffersAdminPage({ searchParams }: PageProps<"/admin/offers">) {
  const sp = await searchParams;
  const rows = await db.select().from(offers).orderBy(asc(offers.sortOrder), asc(offers.id));
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <AdminPageHeader title="Offers" description="Promotions shown on the homepage. Expired offers hide automatically." newHref={adminHref("/offers/new")} newLabel="Add offer" />
      <Flash searchParams={sp} />
      {rows.length === 0 ? (
        <EmptyState>No offers yet. The offers strip stays hidden on the website until you add one.</EmptyState>
      ) : (
        <div className={tableWrap}>
          <table className="w-full min-w-[40rem] text-sm">
            <thead className="border-b border-ink-100">
              <tr>
                <th className={th}>Offer</th>
                <th className={th}>Valid until</th>
                <th className={th}>Status</th>
                <th className={th}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {rows.map((o) => (
                <tr key={o.id}>
                  <td className={td}>
                    <span className="font-semibold text-ink-950">{o.title}</span>
                    {o.badge && <span className="ml-2 rounded bg-saffron-100 px-1.5 py-0.5 text-xs font-bold text-saffron-700">{o.badge}</span>}
                  </td>
                  <td className={td}>
                    {o.validUntil ?? "No end date"}
                    {o.validUntil && o.validUntil < today && <span className="ml-2 text-xs font-semibold text-red-600">Expired</span>}
                  </td>
                  <td className={td}>
                    <ToggleActiveButton active={o.active} action={toggleContentActive.bind(null, "offers", o.id)} />
                  </td>
                  <td className={`${td} text-right whitespace-nowrap`}>
                    <EditLink href={adminHref(`/offers/${o.id}`)} />
                    <DeleteButton compact action={deleteOffer.bind(null, o.id)} confirmText={`Delete offer “${o.title}”?`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
