import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { DropFareForm } from "../DropFareForm";

export const metadata = { title: "Add drop fare" };

export default function NewDropFarePage() {
  return (
    <>
      <AdminPageHeader title="Add drop fare" backHref={adminHref("/drops")} />
      <DropFareForm />
    </>
  );
}
