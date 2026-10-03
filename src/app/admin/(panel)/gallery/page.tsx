import { asc } from "drizzle-orm";
import { db } from "@/db";
import { gallery } from "@/db/schema";
import { AdminPageHeader, EmptyState, Flash } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { SmartImage } from "@/components/ui/SmartImage";
import { deleteGalleryItem, toggleContentActive } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";

export const metadata = { title: "Gallery" };

export default async function GalleryAdminPage({ searchParams }: PageProps<"/admin/gallery">) {
  const sp = await searchParams;
  const rows = await db.select().from(gallery).orderBy(asc(gallery.sortOrder), asc(gallery.id));
  return (
    <>
      <AdminPageHeader title="Gallery" description="Photos in the homepage gallery. Nine photos fill the layout perfectly." newHref={adminHref("/gallery/new")} newLabel="Add photo" />
      <Flash searchParams={sp} />
      {rows.length === 0 ? (
        <EmptyState>No photos yet — the gallery section is hidden until you add some.</EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rows.map((g) => (
            <li key={g.id} className="overflow-hidden rounded-2xl border border-ink-100 bg-white">
              <div className="relative aspect-[4/3] bg-ink-50">
                <SmartImage src={g.image} alt={g.alt || g.title} fill sizes="(min-width: 1280px) 20vw, (min-width: 640px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <p className="min-w-0 truncate text-sm font-semibold text-ink-950" title={g.title}>
                  {g.title}
                </p>
                <div className="flex shrink-0 items-center">
                  <ToggleActiveButton active={g.active} action={toggleContentActive.bind(null, "gallery", g.id)} />
                  <EditLink href={adminHref(`/gallery/${g.id}`)} />
                  <DeleteButton compact action={deleteGalleryItem.bind(null, g.id)} confirmText={`Remove “${g.title}” from the gallery?`} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
