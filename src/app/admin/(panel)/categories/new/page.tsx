import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { CategoryForm } from "../CategoryForm";

export const metadata = { title: "Add category" };

export default function NewCategoryPage() {
  return (
    <>
      <AdminPageHeader title="Add tour category" backHref={adminHref("/categories")} />
      <CategoryForm />
    </>
  );
}
