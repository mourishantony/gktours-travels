import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { VehicleForm } from "../VehicleForm";

export const metadata = { title: "Add vehicle" };

export default function NewVehiclePage() {
  return (
    <>
      <AdminPageHeader title="Add vehicle" backHref={adminHref("/vehicles")} />
      <VehicleForm />
    </>
  );
}
