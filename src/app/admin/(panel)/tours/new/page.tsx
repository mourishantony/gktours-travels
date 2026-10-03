import { asc } from "drizzle-orm";
import { db } from "@/db";
import { tourCategories, vehicles } from "@/db/schema";
import { AdminPageHeader, EmptyState } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { TourForm } from "../TourForm";

export const metadata = { title: "Add package" };

export default async function NewTourPage({ searchParams }: PageProps<"/admin/tours/new">) {
  const sp = await searchParams;
  const [categories, fleet] = await Promise.all([
    db.select().from(tourCategories).orderBy(asc(tourCategories.sortOrder)),
    db.select({ id: vehicles.id, name: vehicles.name, category: vehicles.category, seats: vehicles.seats }).from(vehicles).orderBy(asc(vehicles.sortOrder)),
  ]);
  return (
    <>
      <AdminPageHeader title="Add tour / temple package" backHref={adminHref("/tours")} />
      {categories.length === 0 ? (
        <EmptyState>Create a tour category first.</EmptyState>
      ) : (
        <TourForm categories={categories} fleet={fleet} defaultCategoryId={Number(sp.category) || undefined} />
      )}
    </>
  );
}
