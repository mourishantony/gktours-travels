import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { dropFares } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteDropFare } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";
import { DropFareForm } from "../DropFareForm";

export const metadata = { title: "Edit drop fare" };

export default async function EditDropFarePage({ params }: PageProps<"/admin/drops/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [row] = await db.select().from(dropFares).where(eq(dropFares.id, id)).limit(1);
  if (!row) notFound();
  return (
    <>
      <AdminPageHeader
        title="Edit drop fare"
        description={row.title}
        backHref={adminHref("/drops")}
        actions={<DeleteButton action={deleteDropFare.bind(null, row.id)} confirmText="Delete this fare?" />}
      />
      <DropFareForm item={row} />
    </>
  );
}
