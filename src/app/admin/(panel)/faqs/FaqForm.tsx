import type { Faq } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, TextAreaField, TextField } from "@/components/admin/fields";
import { saveFaq } from "@/actions/admin/content";

export function FaqForm({ faq: f }: { faq?: Faq }) {
  return (
    <AdminForm action={saveFaq.bind(null, f?.id ?? null)} submitLabel={f ? "Save FAQ" : "Add FAQ"}>
      <FormSection title="Question & answer">
        <div className="grid gap-4">
          <TextField name="question" label="Question" required defaultValue={f?.question} maxLength={200} />
          <TextAreaField name="answer" label="Answer" required defaultValue={f?.answer} rows={5} maxLength={1500} />
          <div className="grid gap-3 sm:grid-cols-3">
            <CheckboxField name="active" label="Show on website" defaultChecked={f?.active ?? true} />
            <NumberField name="sortOrder" label="Sort order" defaultValue={f?.sortOrder ?? 0} />
          </div>
        </div>
      </FormSection>
    </AdminForm>
  );
}
