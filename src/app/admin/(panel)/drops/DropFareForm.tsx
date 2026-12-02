import type { DropFare } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, TextField } from "@/components/admin/fields";
import { saveDropFare } from "@/actions/admin/content";

export function DropFareForm({ item: d }: { item?: DropFare }) {
  return (
    <AdminForm action={saveDropFare.bind(null, d?.id ?? null)} submitLabel={d ? "Save fare" : "Add fare"}>
      <FormSection title="One-way drop fare" description="Shown as a card in the “One-way drop only” section on the homepage and the Fleet & Tariff page, with Call and WhatsApp buttons.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TextField name="title" label="Title" required defaultValue={d?.title} maxLength={80} placeholder="Tiruppur Drop" className="sm:col-span-2" />
          <TextField name="vehicle" label="Vehicle" defaultValue={d?.vehicle ?? "Sedan"} maxLength={40} list="drop-vehicles" hint="Leave blank to hide." />
          <datalist id="drop-vehicles">
            {["Sedan", "MUV", "SUV", "Innova Crysta", "Tempo Traveller"].map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
          <NumberField name="price" label="Fare (₹)" required defaultValue={d?.price} min={1} />
          <TextField name="note" label="Note" defaultValue={d?.note ?? "Toll extra"} maxLength={60} list="drop-notes" hint="Shown after the price." className="sm:col-span-2" />
          <datalist id="drop-notes">
            {["Toll extra", "Toll & permit extra"].map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
        </div>
      </FormSection>
      <FormSection title="Visibility">
        <div className="grid gap-3 sm:grid-cols-3">
          <CheckboxField name="active" label="Show on website" defaultChecked={d?.active ?? true} />
          <NumberField name="sortOrder" label="Sort order" hint="Lower numbers appear first." defaultValue={d?.sortOrder ?? 0} />
        </div>
      </FormSection>
    </AdminForm>
  );
}
