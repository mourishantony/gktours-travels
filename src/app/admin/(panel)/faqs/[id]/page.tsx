import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteFaq } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";
import { FaqForm } from "../FaqForm";

export const metadata = { title: "Edit FAQ" };

export default async function EditFaqPage({ params }: PageProps<"/admin/faqs/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [row] = await db.select().from(faqs).where(eq(faqs.id, id)).limit(1);
  if (!row) notFound();
  return (
    <>
      <AdminPageHeader
        title="Edit FAQ"
        description={row.question}
        backHref={adminHref("/faqs")}
        actions={<DeleteButton action={deleteFaq.bind(null, row.id)} confirmText="Delete this FAQ?" />}
      />
      <FaqForm faq={row} />
    </>
  );
}
