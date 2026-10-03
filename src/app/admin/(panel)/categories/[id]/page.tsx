import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { tourCategories } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteCategory } from "@/actions/admin/catalogue";
import { adminHref } from "@/lib/admin-path";
import { CategoryForm } from "../CategoryForm";

export const metadata = { title: "Edit category" };

export default async function EditCategoryPage({ params }: PageProps<"/admin/categories/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [category] = await db.select().from(tourCategories).where(eq(tourCategories.id, id)).limit(1);
  if (!category) notFound();
  return (
    <>
      <AdminPageHeader
        title={category.name}
        backHref={adminHref("/categories")}
        actions={<DeleteButton action={deleteCategory.bind(null, category.id)} confirmText={`Delete “${category.name}”? Only possible when it has no routes.`} />}
      />
      <CategoryForm category={category} />
    </>
  );
}
