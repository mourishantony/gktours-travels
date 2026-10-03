import type { Offer } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, TextAreaField, TextField } from "@/components/admin/fields";
import { ImageField } from "@/components/admin/ImageField";
import { saveOffer } from "@/actions/admin/content";

export function OfferForm({ offer: o }: { offer?: Offer }) {
  return (
    <AdminForm action={saveOffer.bind(null, o?.id ?? null)} submitLabel={o ? "Save offer" : "Add offer"}>
      <FormSection title="Offer" description="Shown as a highlighted card below the services section while active and not expired.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TextField name="title" label="Title" required defaultValue={o?.title} maxLength={120} placeholder="Weekend Ooty special" className="sm:col-span-2" />
          <TextField name="badge" label="Badge" defaultValue={o?.badge} maxLength={30} placeholder="10% OFF" />
          <TextField name="code" label="Promo code (optional)" defaultValue={o?.code} maxLength={30} />
          <TextAreaField name="description" label="Description" defaultValue={o?.description} rows={2} maxLength={400} className="sm:col-span-2 lg:col-span-4" />
          <TextField name="validUntil" label="Valid until" type="date" defaultValue={o?.validUntil ?? ""} hint="Hidden automatically after this date." />
          <TextField name="ctaLabel" label="Button text" defaultValue={o?.ctaLabel ?? "Book now"} maxLength={40} />
          <TextField name="ctaHref" label="Button link" defaultValue={o?.ctaHref ?? "/book"} maxLength={300} hint="e.g. /tours/one-day-tours" className="sm:col-span-2" />
        </div>
      </FormSection>
      <FormSection title="Image (optional)">
        <ImageField defaultValue={o?.image} />
      </FormSection>
      <FormSection title="Visibility">
        <div className="grid gap-3 sm:grid-cols-3">
          <CheckboxField name="active" label="Show on website" defaultChecked={o?.active ?? true} />
          <NumberField name="sortOrder" label="Sort order" defaultValue={o?.sortOrder ?? 0} />
        </div>
      </FormSection>
    </AdminForm>
  );
}
