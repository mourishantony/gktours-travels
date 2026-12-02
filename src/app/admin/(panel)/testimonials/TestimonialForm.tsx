import type { Testimonial } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { saveTestimonial } from "@/actions/admin/content";

export function TestimonialForm({ item: t }: { item?: Testimonial }) {
  return (
    <AdminForm action={saveTestimonial.bind(null, t?.id ?? null)} submitLabel={t ? "Save testimonial" : "Add testimonial"}>
      <FormSection
        title="Customer review"
        description="Only publish genuine reviews. For Google reviews, copy the reviewer's name, star rating and text exactly as they appear on GK's Google profile."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SelectField
            name="source"
            label="Source"
            defaultValue={t?.source ?? "google"}
            options={[
              { value: "google", label: "Google review" },
              { value: "direct", label: "Direct feedback" },
            ]}
          />
          <TextField name="name" label="Customer name" required defaultValue={t?.name} maxLength={80} />
          <TextField name="location" label="Location" defaultValue={t?.location} maxLength={80} placeholder="Coimbatore" />
          <SelectField
            name="rating"
            label="Rating"
            defaultValue={t?.rating ?? ""}
            options={[{ value: "", label: "No rating" }, ...[5, 4, 3, 2, 1].map((n) => ({ value: n, label: `${n} star${n > 1 ? "s" : ""}` }))]}
          />
          <TextAreaField name="text" label="Review" required defaultValue={t?.text} rows={4} maxLength={1000} className="sm:col-span-2 lg:col-span-4" />
          <CheckboxField name="active" label="Show on website" defaultChecked={t?.active ?? true} className="sm:col-span-2" />
          <NumberField name="sortOrder" label="Sort order" defaultValue={t?.sortOrder ?? 0} />
        </div>
      </FormSection>
    </AdminForm>
  );
}
