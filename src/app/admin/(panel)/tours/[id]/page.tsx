import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { tourCategories, tours, vehicles } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteTour } from "@/actions/admin/catalogue";
import { adminHref } from "@/lib/admin-path";
import { TourForm } from "../TourForm";

export const metadata = { title: "Edit package" };

export default async function EditTourPage({ params }: PageProps<"/admin/tours/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [[tour], categories, fleet] = await Promise.all([
    db.select().from(tours).where(eq(tours.id, id)).limit(1),
    db.select().from(tourCategories).orderBy(asc(tourCategories.sortOrder)),
    db.select({ id: vehicles.id, name: vehicles.name, category: vehicles.category, seats: vehicles.seats }).from(vehicles).orderBy(asc(vehicles.sortOrder)),
  ]);
  if (!tour) notFound();
  return (
    <>
      <AdminPageHeader
        title={tour.title}
        backHref={adminHref(`/tours?category=${tour.categoryId}`)}
        actions={<DeleteButton action={deleteTour.bind(null, tour.id)} confirmText={`Delete “${tour.title}”?`} />}
      />
      <TourForm tour={tour} categories={categories} fleet={fleet} />
    </>
  );
}
