import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { offers } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteOffer } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";
import { OfferForm } from "../OfferForm";

export const metadata = { title: "Edit offer" };

export default async function EditOfferPage({ params }: PageProps<"/admin/offers/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [row] = await db.select().from(offers).where(eq(offers.id, id)).limit(1);
  if (!row) notFound();
  return (
    <>
      <AdminPageHeader
        title="Edit offer"
        description={row.title}
        backHref={adminHref("/offers")}
        actions={<DeleteButton action={deleteOffer.bind(null, row.id)} confirmText="Delete this offer?" />}
      />
      <OfferForm offer={row} />
    </>
  );
}
