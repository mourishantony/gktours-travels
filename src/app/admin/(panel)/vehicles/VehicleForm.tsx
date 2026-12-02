import type { Vehicle } from "@/db/schema";
import { AdminForm } from "@/components/admin/AdminForm";
import { CheckboxField, FormSection, NumberField, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { ImageField } from "@/components/admin/ImageField";
import { TariffSection } from "@/components/admin/TariffSection";
import { saveVehicle } from "@/actions/admin/catalogue";

const CATEGORY_SUGGESTIONS = ["Sedan", "Luxury Sedan", "MUV", "SUV", "Premium SUV", "Luxury SUV", "Mini Van", "Van", "Coach"];

export function VehicleForm({ vehicle }: { vehicle?: Vehicle }) {
  const v = vehicle;
  return (
    <AdminForm action={saveVehicle.bind(null, v?.id ?? null)} submitLabel={v ? "Save vehicle" : "Add vehicle"}>
      <FormSection title="Vehicle details">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <TextField name="name" label="Name" required defaultValue={v?.name} maxLength={80} placeholder="e.g. Innova Crysta A/C" />
          <TextField name="slug" label="URL slug" defaultValue={v?.slug} hint="Leave blank to generate from the name." maxLength={120} />
          <TextField name="category" label="Category" required defaultValue={v?.category ?? "Sedan"} list="vehicle-categories" maxLength={40} />
          <datalist id="vehicle-categories">
            {CATEGORY_SUGGESTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <NumberField name="seats" label="Seats" required defaultValue={v?.seats ?? 4} min={1} max={60} />
          <SelectField
            name="ac"
            label="Air-conditioning"
            defaultValue={v?.ac ?? "ac"}
            options={[
              { value: "ac", label: "A/C" },
              { value: "non-ac", label: "Non A/C" },
              { value: "unspecified", label: "Don't show" },
            ]}
          />
          <SelectField
            name="bodyStyle"
            label="Illustration style"
            hint="Used when no photo is uploaded."
            defaultValue={v?.bodyStyle ?? "sedan"}
            options={[
              { value: "sedan", label: "Sedan" },
              { value: "suv", label: "SUV / MUV" },
              { value: "van", label: "Van / Traveller" },
            ]}
          />
          <TextAreaField name="description" label="Short description (optional)" defaultValue={v?.description} rows={2} maxLength={600} className="sm:col-span-2 lg:col-span-3" />
        </div>
      </FormSection>

      <FormSection title="Vehicle photo" description="Shown on the vehicle card, fleet page and tour fare cards. Without a photo, an illustration is shown.">
        <ImageField
          label="Photo"
          aspect="16 / 10"
          uploadLabel={v?.image ? "Replace photo" : "Upload photo"}
          defaultValue={v?.image}
          hint="Landscape photo with the whole vehicle in view works best — the preview shows the exact 16:10 frame used on the website. JPG, PNG, WebP or AVIF up to 8 MB; optimised automatically."
        />
      </FormSection>

      <div className="space-y-4">
        <h2 className="font-sans text-base font-bold text-ink-950">Tariffs</h2>
        <TariffSection name="local_enabled" title="Local · hourly duty" description="10-hour city package" defaultEnabled={!!v?.local || !v}>
          <NumberField name="local_price10h" label="10-hr fare (₹)" defaultValue={v?.local?.price10h} />
          <NumberField name="local_freeKm" label="Free km" defaultValue={v?.local?.freeKm ?? 80} />
          <NumberField name="local_extraHour" label="Extra hour (₹)" defaultValue={v?.local?.extraHour} />
          <NumberField name="local_extraKm" label="Extra km (₹/km)" defaultValue={v?.local?.extraKm} />
          <CheckboxField name="local_has8h" label="8-hour package available" hint="Shown as “fare on request”." defaultChecked={v?.local?.has8h ?? true} className="sm:col-span-2" />
        </TariffSection>

        <TariffSection name="day_enabled" title="Outstation · day basis" description="Per-day hire including driver bata" defaultEnabled={!!v?.outstationDay}>
          <NumberField name="day_perDay" label="Per day incl. bata (₹)" defaultValue={v?.outstationDay?.perDay} />
          <NumberField name="day_rentPerDay" label="Rent / day (₹, optional)" defaultValue={v?.outstationDay?.rentPerDay ?? ""} />
          <NumberField name="day_freeKmPerDay" label="Free km / day" defaultValue={v?.outstationDay?.freeKmPerDay ?? 100} />
          <NumberField name="day_extraKm" label="Extra km (₹/km)" defaultValue={v?.outstationDay?.extraKm} />
        </TariffSection>

        <TariffSection name="km_enabled" title="Outstation · km basis" description="Per-km billing with a daily minimum" defaultEnabled={!!v?.outstationKm}>
          <NumberField name="km_minFare" label="Minimum fare / day (₹)" defaultValue={v?.outstationKm?.minFare} />
          <NumberField name="km_minKmPerDay" label="Min km / day" defaultValue={v?.outstationKm?.minKmPerDay ?? 300} />
          <NumberField name="km_perKm" label="Fare / km (₹)" defaultValue={v?.outstationKm?.perKm} />
          <NumberField name="km_driverBata" label="Driver bata / day (₹)" defaultValue={v?.outstationKm?.driverBata ?? 400} />
        </TariffSection>

        <TariffSection name="airport_enabled" title="Airport transfer" description="One-way: airport → hotel within a set distance, plus optional fixed-fare routes" defaultEnabled={!!v?.airport}>
          <NumberField name="airport_hotelFare" label="Airport → hotel fare (₹)" defaultValue={v?.airport?.hotel?.fare ?? ""} hint="Leave blank if not offered." />
          <NumberField
            name="airport_hotelKm"
            label="Hotel fare covers up to (km)"
            defaultValue={v?.airport?.hotel?.km ?? 10}
            hint="Beyond this, extra km use the Local extra-km rate above."
          />
          <NumberField name="airport_fare" label="Fixed fare for other routes (₹)" defaultValue={v?.airport?.routes.length ? v.airport.fare : ""} />
          <TextAreaField
            name="airport_routes"
            label="Other routes (one per line)"
            defaultValue={v?.airport?.routes.join("\n") ?? ""}
            placeholder="Coimbatore Airport To Isha Yoga Center"
            rows={3}
            className="sm:col-span-2 lg:col-span-4"
          />
        </TariffSection>
      </div>

      <FormSection title="Visibility">
        <div className="grid gap-3 sm:grid-cols-3">
          <CheckboxField name="active" label="Show on website" defaultChecked={v?.active ?? true} />
          <CheckboxField name="featured" label="Featured" hint="Highlight this vehicle." defaultChecked={v?.featured ?? false} />
          <NumberField name="sortOrder" label="Sort order" hint="Lower numbers appear first." defaultValue={v?.sortOrder ?? 0} />
        </div>
      </FormSection>
    </AdminForm>
  );
}
