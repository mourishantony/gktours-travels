import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { FaqForm } from "../FaqForm";

export const metadata = { title: "Add FAQ" };

export default function NewFaqPage() {
  return (
    <>
      <AdminPageHeader title="Add FAQ" backHref={adminHref("/faqs")} />
      <FaqForm />
    </>
  );
}
