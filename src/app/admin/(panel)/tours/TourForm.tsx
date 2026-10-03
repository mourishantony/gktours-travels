import type { Tour, TourCategory } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { ImageField } from "@/components/admin/ImageField";
import { FareEditor, type FleetOption } from "@/components/admin/FareEditor";
import { saveTour } from "@/actions/admin/catalogue";

const DEFAULT_INCLUSIONS = ["Vehicle Cost", "Parking & Toll", "Driver Allowance", "24/7 support desk"];

export function TourForm({ tour: t, categories, fleet, defaultCategoryId }: { tour?: Tour; categories: TourCategory[]; fleet: FleetOption[]; defaultCategoryId?: number }) {
  return (
    <AdminForm action={saveTour.bind(null, t?.id ?? null)} submitLabel={t ? "Save package" : "Add package"}>
      <FormSection title="Package" description="Tour and temple packages appear under their category on the website.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SelectField
            name="categoryId"
            label="Category"
            required
            defaultValue={t?.categoryId ?? defaultCategoryId ?? categories[0]?.id}
            options={categories.map((c) => ({ value: c.id, label: `${c.name}${c.kind === "temple" ? " (temple)" : ""}` }))}
            className="lg:col-span-2"
          />
          <TextField name="origin" label="Starting city" defaultValue={t?.origin ?? "Coimbatore"} maxLength={60} />
          <NumberField name="startingPrice" label="“From” price override (₹)" defaultValue={t?.startingPrice ?? ""} hint="Blank = cheapest fare." />
          <TextField name="title" label="Title" required defaultValue={t?.title} placeholder="Coimbatore – Ooty – Coimbatore" maxLength={160} className="sm:col-span-2" />
          <TextField name="slug" label="URL slug" defaultValue={t?.slug} hint="Blank = from title." maxLength={120} className="sm:col-span-2" />
          <TextAreaField name="summary" label="Summary" defaultValue={t?.summary} rows={3} maxLength={600} className="sm:col-span-2 lg:col-span-4" />
          <TextAreaField name="highlights" label="Highlights (one per line)" defaultValue={t?.highlights.join("\n")} rows={5} placeholder={"Doddabetta Peak\nBotanical Garden\nOoty Lake"} className="sm:col-span-2" />
          <TextAreaField name="inclusions" label="Inclusions (one per line)" defaultValue={(t?.inclusions ?? DEFAULT_INCLUSIONS).join("\n")} rows={5} className="sm:col-span-2" />
        </div>
      </FormSection>

      <FormSection title="Vehicle fares" description="All-inclusive fixed fare per vehicle. Pick a fleet vehicle to fill the name, type and seats automatically.">
        <FareEditor defaultValue={t?.fares ?? []} fleet={fleet} />
      </FormSection>

      <FormSection title="Image">
        <ImageField defaultValue={t?.image} hint="Optional — a matching destination photo is used automatically when empty." />
      </FormSection>

      <FormSection title="Visibility">
        <div className="grid gap-3 sm:grid-cols-3">
          <CheckboxField name="active" label="Show on website" defaultChecked={t?.active ?? true} />
          <CheckboxField name="featured" label="Featured on homepage" hint="Listed under “Popular day trips”." defaultChecked={t?.featured ?? false} />
          <NumberField name="sortOrder" label="Sort order" defaultValue={t?.sortOrder ?? 0} />
        </div>
      </FormSection>
    </AdminForm>
  );
}
