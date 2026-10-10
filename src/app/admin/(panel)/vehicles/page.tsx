import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { AdminPageHeader, EmptyState, Flash, tableWrap, td, th } from "@/components/admin/AdminPageHeader";
import { DeleteButton, EditLink, ToggleActiveButton } from "@/components/admin/RowActions";
import { deleteVehicle, toggleCatalogueActive } from "@/actions/admin/catalogue";
import { adminHref } from "@/lib/admin-path";
import { formatINR } from "@/lib/format";
import { SmartImage } from "@/components/ui/SmartImage";
import { ImageOff } from "lucide-react";

export const metadata = { title: "Vehicles & tariff" };

export default async function VehiclesAdminPage({ searchParams }: PageProps<"/admin/vehicles">) {
  const sp = await searchParams;
  const rows = await db.select().from(vehicles).orderBy(asc(vehicles.sortOrder), asc(vehicles.id));
  const withoutPhoto = rows.filter((v) => !v.image);
  const chip = (on: boolean, label: string) => (
    <span className={`rounded-md px-1.5 py-0.5 text-[0.7rem] font-semibold ${on ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-300 line-through"}`}>{label}</span>
  );

  return (
    <>
      <AdminPageHeader title="Vehicles & tariff" description="Add, edit or remove vehicles and their local, outstation and airport fares." newHref={adminHref("/vehicles/new")} newLabel="Add vehicle" />
      <Flash searchParams={sp} />
      {withoutPhoto.length > 0 && (
        <p className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <ImageOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            <strong>{withoutPhoto.length} without a photo</strong> (showing an illustration on the website): {withoutPhoto.map((v) => v.name).join(", ")}. Open a vehicle and use <em>Upload photo</em>.
          </span>
        </p>
      )}
      {rows.length === 0 ? (
        <EmptyState>No vehicles yet.</EmptyState>
      ) : (
        <div className={tableWrap}>
          <table className="w-full min-w-[58rem] text-sm">
            <thead className="border-b border-ink-100">
              <tr>
                <th className={th}>Photo</th>
                <th className={th}>Vehicle</th>
                <th className={th}>Seats</th>
                <th className={th}>Local 10 hr</th>
                <th className={th}>Tariffs offered</th>
                <th className={th}>Status</th>
                <th className={th}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {rows.map((v) => (
                <tr key={v.id} className="hover:bg-ink-50/50">
                  <td className={td}>
                    <Link href={adminHref(`/vehicles/${v.id}`)} className="relative block h-12 w-20 overflow-hidden rounded-lg border border-ink-100 bg-ink-50" title={v.image ? "Change photo" : "Add photo"}>
                      {v.image ? (
                        <SmartImage src={v.image} alt="" fill sizes="80px" className="object-cover" />
                      ) : (
                        <span className="grid size-full place-items-center text-[0.65rem] font-semibold text-ink-400">No photo</span>
                      )}
                    </Link>
                  </td>
                  <td className={td}>
                    <span className="font-semibold text-ink-950">{v.name}</span>
                    <span className="block text-xs text-ink-500">{v.category}</span>
                  </td>
                  <td className={td}>{v.seats}</td>
                  <td className={td}>{v.local ? formatINR(v.local.price10h) : "—"}</td>
                  <td className={td}>
                    <span className="flex flex-wrap gap-1">
                      {chip(!!v.local, "Local")}
                      {chip(!!v.outstationDay, "Day")}
                      {chip(!!v.outstationKm, "Km")}
                      {chip(!!v.airport, "Airport")}
                    </span>
                  </td>
                  <td className={td}>
                    <ToggleActiveButton active={v.active} action={toggleCatalogueActive.bind(null, "vehicles", v.id)} />
                  </td>
                  <td className={`${td} text-right whitespace-nowrap`}>
                    <EditLink href={adminHref(`/vehicles/${v.id}`)} />
                    <DeleteButton compact action={deleteVehicle.bind(null, v.id)} confirmText={`Delete “${v.name}”? This removes it and its tariffs from the website.`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
