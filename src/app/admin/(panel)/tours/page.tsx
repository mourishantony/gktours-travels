import Link from "next/link";
import { and, asc, eq, like, type SQL } from "drizzle-orm";
import { Search } from "lucide-react";
import { db } from "@/db";
import { tourCategories, tours } from "@/db/schema";
import { AdminPageHeader, EmptyState, Flash, tableWrap, td, th } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { deleteTour, toggleCatalogueActive } from "@/actions/admin/catalogue";
import { adminHref } from "@/lib/admin-path";
import { tourStartingPrice } from "@/lib/data-utils";
import { cn, formatINR } from "@/lib/format";

export const metadata = { title: "Tour & temple packages" };

export default async function ToursAdminPage({ searchParams }: PageProps<"/admin/tours">) {
  const sp = await searchParams;
  const categoryId = Number(sp.category) || null;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";

  const filters: SQL[] = [];
  if (categoryId) filters.push(eq(tours.categoryId, categoryId));
  if (q) filters.push(like(tours.title, `%${q.replace(/[%_]/g, "")}%`));

  const [categories, rows] = await Promise.all([
    db.select().from(tourCategories).orderBy(asc(tourCategories.sortOrder)),
    db
      .select({ t: tours, catName: tourCategories.name, catSlug: tourCategories.slug })
      .from(tours)
      .innerJoin(tourCategories, eq(tourCategories.id, tours.categoryId))
      .where(filters.length ? and(...filters) : undefined)
      .orderBy(asc(tourCategories.sortOrder), asc(tours.sortOrder), asc(tours.id)),
  ]);

  const pill = (active: boolean) =>
    cn("rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap", active ? "border-ink-900 bg-ink-900 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-ink-400");

  return (
    <>
      <AdminPageHeader
        title="Tour & temple packages"
        description="Add, edit, hide or remove routes and their per-vehicle fares."
        newHref={adminHref(`/tours/new${categoryId ? `?category=${categoryId}` : ""}`)}
        newLabel="Add package"
      />
      <Flash searchParams={sp} />

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Filter by category" className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
          <Link href={adminHref("/tours")} className={pill(!categoryId)}>
            All
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={adminHref(`/tours?category=${c.id}`)} className={pill(categoryId === c.id)}>
              {c.name}
            </Link>
          ))}
        </nav>
        <form className="relative" role="search">
          {categoryId && <input type="hidden" name="category" value={categoryId} />}
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input name="q" defaultValue={q} placeholder="Search title…" aria-label="Search packages" className="h-10 w-full rounded-xl border border-ink-200 bg-white pr-3 pl-9 text-sm focus:border-ink-900 focus:outline-none lg:w-64" />
        </form>
      </div>

      {rows.length === 0 ? (
        <EmptyState>No packages match. Try another category or add a new package.</EmptyState>
      ) : (
        <div className={tableWrap}>
          <table className="w-full min-w-[52rem] text-sm">
            <thead className="border-b border-ink-100">
              <tr>
                <th className={th}>Package</th>
                <th className={th}>Category</th>
                <th className={th}>From</th>
                <th className={th}>Fares</th>
                <th className={th}>Status</th>
                <th className={th}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {rows.map(({ t, catName, catSlug }) => (
                <tr key={t.id} className="hover:bg-ink-50/50">
                  <td className={td}>
                    <span className="font-semibold text-ink-950">{t.title}</span>
                    {t.featured && <span className="ml-2 rounded bg-saffron-100 px-1.5 py-0.5 text-[0.65rem] font-bold text-saffron-700">FEATURED</span>}
                    <a href={`/tours/${catSlug}/${t.slug}`} target="_blank" rel="noopener" className="block text-xs text-ink-500 hover:underline">
                      /tours/{catSlug}/{t.slug}
                    </a>
                  </td>
                  <td className={td}>{catName}</td>
                  <td className={td}>{formatINR(tourStartingPrice(t))}</td>
                  <td className={td}>{t.fares.length}</td>
                  <td className={td}>
                    <ToggleActiveButton active={t.active} action={toggleCatalogueActive.bind(null, "tours", t.id)} />
                  </td>
                  <td className={`${td} text-right whitespace-nowrap`}>
                    <EditLink href={adminHref(`/tours/${t.id}`)} />
                    <DeleteButton compact action={deleteTour.bind(null, t.id)} confirmText={`Delete “${t.title}” (${catName})? This removes its page from the website.`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-xs text-ink-500">{rows.length} packages shown</p>
    </>
  );
}
