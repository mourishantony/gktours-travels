import type { GalleryItem } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, TextField } from "@/components/admin/fields";
import { ImageField } from "@/components/admin/ImageField";
import { saveGalleryItem } from "@/actions/admin/content";

export function GalleryForm({ item: g }: { item?: GalleryItem }) {
  return (
    <AdminForm action={saveGalleryItem.bind(null, g?.id ?? null)} submitLabel={g ? "Save photo" : "Add photo"}>
      <FormSection title="Photo">
        <ImageField defaultValue={g?.image} hint="Required. Use photos you own or have permission to use." />
      </FormSection>
      <FormSection title="Details">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="title" label="Caption" required defaultValue={g?.title} maxLength={100} placeholder="Ooty — hills & tea gardens" />
          <TextField name="alt" label="Alt text (accessibility)" defaultValue={g?.alt} maxLength={200} hint="Describe the photo for screen readers." />
          <CheckboxField name="active" label="Show on website" defaultChecked={g?.active ?? true} />
          <NumberField name="sortOrder" label="Sort order" defaultValue={g?.sortOrder ?? 0} />
        </div>
      </FormSection>
    </AdminForm>
  );
}
