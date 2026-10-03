import type { TourCategory } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { ImageField } from "@/components/admin/ImageField";
import { saveCategory } from "@/actions/admin/catalogue";

export function CategoryForm({ category: c }: { category?: TourCategory }) {
  return (
    <AdminForm action={saveCategory.bind(null, c?.id ?? null)} submitLabel={c ? "Save category" : "Add category"}>
      <FormSection title="Category" description="Groups tours on the website, e.g. “Three-Day Tours” or “Pilgrimage Tours”.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TextField name="name" label="Name" required defaultValue={c?.name} maxLength={80} className="lg:col-span-2" />
          <TextField name="slug" label="URL slug" defaultValue={c?.slug} hint="Blank = from name. Changing it changes page URLs." maxLength={120} className="lg:col-span-2" />
          <SelectField
            name="kind"
            label="Type"
            defaultValue={c?.kind ?? "tour"}
            options={[
              { value: "tour", label: "Tour package" },
              { value: "temple", label: "Temple / pilgrimage package" },
            ]}
            className="lg:col-span-2"
          />
          <NumberField name="days" label="Duration (days)" defaultValue={c?.days ?? ""} hint="Leave blank if it varies." />
          <NumberField name="sortOrder" label="Sort order" defaultValue={c?.sortOrder ?? 0} />
          <TextAreaField name="summary" label="Summary" defaultValue={c?.summary} rows={3} maxLength={400} className="sm:col-span-2 lg:col-span-4" />
        </div>
      </FormSection>
      <FormSection title="Cover image">
        <ImageField defaultValue={c?.image} />
      </FormSection>
      <FormSection title="Visibility">
        <CheckboxField name="active" label="Show on website" defaultChecked={c?.active ?? true} className="max-w-sm" />
      </FormSection>
    </AdminForm>
  );
}
