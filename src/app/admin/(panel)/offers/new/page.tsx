import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { OfferForm } from "../OfferForm";

export const metadata = { title: "Add offer" };

export default function NewOfferPage() {
  return (
    <>
      <AdminPageHeader title="Add offer" backHref={adminHref("/offers")} />
      <OfferForm />
    </>
  );
}
