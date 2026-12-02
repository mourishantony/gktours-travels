import { asc } from "drizzle-orm";
import { db } from "@/db";
import { dropFares } from "@/db/schema";
import { AdminPageHeader, EmptyState, Flash, tableWrap, td, th } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { deleteDropFare, toggleContentActive } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";
import { formatINR } from "@/lib/format";

export const metadata = { title: "One-way drops" };

export default async function DropFaresAdminPage({ searchParams }: PageProps<"/admin/drops">) {
  const sp = await searchParams;
  const rows = await db.select().from(dropFares).orderBy(asc(dropFares.sortOrder), asc(dropFares.id));
  return (
    <>
      <AdminPageHeader
        title="One-way drops"
        description="Flat fares for one-way drops from Coimbatore (and other fixed packages), shown on the homepage and the Fleet & Tariff page."
        newHref={adminHref("/drops/new")}
        newLabel="Add fare"
      />
      <Flash searchParams={sp} />
      {rows.length === 0 ? (
        <EmptyState>No drop fares yet. The section stays hidden on the website until you add one.</EmptyState>
      ) : (
        <div className={tableWrap}>
          <table className="w-full min-w-[40rem] text-sm">
            <thead className="border-b border-ink-100">
              <tr>
                <th className={th}>Fare</th>
                <th className={th}>Vehicle</th>
                <th className={th}>Price</th>
                <th className={th}>Status</th>
                <th className={th}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {rows.map((d) => (
                <tr key={d.id}>
                  <td className={td}>
                    <span className="font-semibold text-ink-950">{d.title}</span>
                    {d.note && <span className="block text-xs text-ink-500">{d.note}</span>}
                  </td>
                  <td className={td}>{d.vehicle || "—"}</td>
                  <td className={`${td} font-semibold whitespace-nowrap text-ink-950`}>{formatINR(d.price)}</td>
                  <td className={td}>
                    <ToggleActiveButton active={d.active} action={toggleContentActive.bind(null, "dropFares", d.id)} />
                  </td>
                  <td className={`${td} text-right whitespace-nowrap`}>
                    <EditLink href={adminHref(`/drops/${d.id}`)} />
                    <DeleteButton compact action={deleteDropFare.bind(null, d.id)} confirmText={`Delete “${d.title}”?`} />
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
