import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { gallery } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteGalleryItem } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";
import { GalleryForm } from "../GalleryForm";

export const metadata = { title: "Edit photo" };

export default async function EditGalleryPage({ params }: PageProps<"/admin/gallery/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [row] = await db.select().from(gallery).where(eq(gallery.id, id)).limit(1);
  if (!row) notFound();
  return (
    <>
      <AdminPageHeader
        title="Edit photo"
        description={row.title}
        backHref={adminHref("/gallery")}
        actions={<DeleteButton action={deleteGalleryItem.bind(null, row.id)} confirmText="Delete this photo?" />}
      />
      <GalleryForm item={row} />
    </>
  );
}
