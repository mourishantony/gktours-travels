import Link from "next/link";
import { asc, count, eq } from "drizzle-orm";
import { db } from "@/db";
import { tourCategories, tours } from "@/db/schema";
import { AdminPageHeader, Flash, tableWrap, td, th } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { deleteCategory, toggleCatalogueActive } from "@/actions/admin/catalogue";
import { adminHref } from "@/lib/admin-path";

export const metadata = { title: "Tour categories" };

export default async function CategoriesAdminPage({ searchParams }: PageProps<"/admin/categories">) {
  const sp = await searchParams;
  const rows = await db
    .select({ c: tourCategories, n: count(tours.id) })
    .from(tourCategories)
    .leftJoin(tours, eq(tours.categoryId, tourCategories.id))
    .groupBy(tourCategories.id)
    .orderBy(asc(tourCategories.sortOrder), asc(tourCategories.id));

  return (
    <>
      <AdminPageHeader
        title="Tour categories"
        description="Tour packages (by duration) and temple packages. Each category has its own page listing its routes."
        newHref={adminHref("/categories/new")}
        newLabel="Add category"
      />
      <Flash searchParams={sp} />
      <div className={tableWrap}>
        <table className="w-full min-w-[44rem] text-sm">
          <thead className="border-b border-ink-100">
            <tr>
              <th className={th}>Category</th>
              <th className={th}>Type</th>
              <th className={th}>Routes</th>
              <th className={th}>Status</th>
              <th className={th}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {rows.map(({ c, n }) => (
              <tr key={c.id} className="hover:bg-ink-50/50">
                <td className={td}>
                  <span className="font-semibold text-ink-950">{c.name}</span>
                  <span className="block text-xs text-ink-500">/tours/{c.slug}</span>
                </td>
                <td className={td}>{c.kind === "temple" ? "Temple package" : `Tour${c.days ? ` · ${c.days} day${c.days > 1 ? "s" : ""}` : ""}`}</td>
                <td className={td}>
                  <Link href={adminHref(`/tours?category=${c.id}`)} className="font-semibold text-ink-900 underline-offset-2 hover:underline">
                    {n} routes
                  </Link>
                </td>
                <td className={td}>
                  <ToggleActiveButton active={c.active} action={toggleCatalogueActive.bind(null, "categories", c.id)} />
                </td>
                <td className={`${td} text-right whitespace-nowrap`}>
                  <EditLink href={adminHref(`/categories/${c.id}`)} />
                  <DeleteButton compact action={deleteCategory.bind(null, c.id)} confirmText={n ? `“${c.name}” has ${n} routes. Delete or move them first.` : `Delete “${c.name}”?`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
