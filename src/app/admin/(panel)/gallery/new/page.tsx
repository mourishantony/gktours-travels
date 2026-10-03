import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { GalleryForm } from "../GalleryForm";

export const metadata = { title: "Add photo" };

export default function NewGalleryPage() {
  return (
    <>
      <AdminPageHeader title="Add photo" backHref={adminHref("/gallery")} />
      <GalleryForm />
    </>
  );
}
