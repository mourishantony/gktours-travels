import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteVehicle } from "@/actions/admin/catalogue";
import { adminHref } from "@/lib/admin-path";
import { VehicleForm } from "../VehicleForm";

export const metadata = { title: "Edit vehicle" };

export default async function EditVehiclePage({ params }: PageProps<"/admin/vehicles/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.id, id)).limit(1);
  if (!vehicle) notFound();
  return (
    <>
      <AdminPageHeader
        title={vehicle.name}
        description="Edit details and tariffs. Saving updates the website immediately."
        backHref={adminHref("/vehicles")}
        actions={<DeleteButton action={deleteVehicle.bind(null, vehicle.id)} confirmText={`Delete “${vehicle.name}”?`} />}
      />
      <VehicleForm vehicle={vehicle} />
    </>
  );
}
