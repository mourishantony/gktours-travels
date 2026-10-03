import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { adminHref } from "@/lib/admin-path";
import { TestimonialForm } from "../TestimonialForm";

export const metadata = { title: "Add testimonial" };

export default function NewTestimonialPage() {
  return (
    <>
      <AdminPageHeader title="Add testimonial" backHref={adminHref("/testimonials")} />
      <TestimonialForm />
    </>
  );
}
