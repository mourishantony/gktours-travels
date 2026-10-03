import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteButton } from "@/components/admin/RowActions";
import { deleteTestimonial } from "@/actions/admin/content";
import { adminHref } from "@/lib/admin-path";
import { TestimonialForm } from "../TestimonialForm";

export const metadata = { title: "Edit testimonial" };

export default async function EditTestimonialPage({ params }: PageProps<"/admin/testimonials/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [row] = await db.select().from(testimonials).where(eq(testimonials.id, id)).limit(1);
  if (!row) notFound();
  return (
    <>
      <AdminPageHeader
        title="Edit testimonial"
        description={row.name}
        backHref={adminHref("/testimonials")}
        actions={<DeleteButton action={deleteTestimonial.bind(null, row.id)} confirmText="Delete this testimonial?" />}
      />
      <TestimonialForm item={row} />
    </>
  );
}
