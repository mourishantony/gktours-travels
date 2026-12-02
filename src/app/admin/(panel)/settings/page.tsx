import { AdminForm } from "@/components/admin/AdminForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormSection, NumberField, TextField } from "@/components/admin/fields";
import { BranchEditor } from "@/components/admin/BranchEditor";
import { saveSettings } from "@/actions/admin/content";
import { changePassword } from "@/actions/admin/auth";
import { getSettings } from "@/lib/data";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const s = await getSettings();
  return (
    <>
      <AdminPageHeader title="Settings" description="Business details used across the website — header, footer, contact section, booking hand-off and search-engine data." />

      <AdminForm action={saveSettings} submitLabel="Save settings">
        <FormSection title="Business">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="businessName" label="Business name" required defaultValue={s.businessName} maxLength={80} />
            <TextField name="tagline" label="Tagline" defaultValue={s.tagline} maxLength={120} />
          </div>
        </FormSection>

        <FormSection title="Contact" description="Leave a field empty to hide it. Call/WhatsApp buttons fall back to the contact form until a number is set.">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="phone" label="Phone number" type="tel" defaultValue={s.phone} placeholder="+91 98765 43210" />
            <TextField name="whatsapp" label="WhatsApp number" type="tel" defaultValue={s.whatsapp} placeholder="+91 98765 43210" hint="Include the country code." />
            <TextField name="email" label="Email" type="email" defaultValue={s.email} />
            <TextField name="hours" label="Operating hours" defaultValue={s.hours} maxLength={80} />
            <TextField name="address" label="Head office address" defaultValue={s.address} maxLength={300} className="sm:col-span-2" />
            <TextField name="city" label="Head office city / region" defaultValue={s.city} maxLength={80} hint="The first part (e.g. “Coimbatore”) names the head office." />
            <TextField name="mapQuery" label="Google Maps search text" defaultValue={s.mapQuery} maxLength={300} hint="Business name + address works best." />
          </div>
        </FormSection>

        <FormSection
          title="Branches"
          description="Other offices besides the head office. Each one is shown in the contact section, the footer, the homepage location tag and Google's business data. Leave the phone empty to use the main number."
        >
          <BranchEditor defaultValue={s.branches} />
        </FormSection>

        <FormSection
          title="Google reviews"
          description="Shown in the reviews section, the homepage hero and the footer. Copy the rating and count from GK's Google Business Profile and keep them up to date; leave blank to hide."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              name="googleProfileUrl"
              label="Google Maps / reviews page link"
              defaultValue={s.googleProfileUrl}
              placeholder="https://maps.app.goo.gl/…"
              hint="Open GK on Google Maps → Share → Copy link."
            />
            <TextField
              name="googleReviewUrl"
              label="“Write a review” link"
              defaultValue={s.googleReviewUrl}
              placeholder="https://g.page/r/…/review"
              hint="Google Business Profile → Ask for reviews → copy the link."
            />
            <TextField name="googleRating" label="Google rating" inputMode="decimal" defaultValue={s.googleRating ?? ""} placeholder="4.8" hint="Between 1.0 and 5.0." />
            <NumberField name="googleReviewCount" label="Number of Google reviews" defaultValue={s.googleReviewCount ?? ""} min={0} />
          </div>
        </FormSection>

        <FormSection title="Social">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="facebook" label="Facebook page URL" defaultValue={s.facebook} placeholder="https://facebook.com/…" />
            <TextField name="instagram" label="Instagram URL" defaultValue={s.instagram} placeholder="https://instagram.com/…" />
          </div>
        </FormSection>
      </AdminForm>

      <div className="mt-10 max-w-2xl">
        <AdminForm action={changePassword} submitLabel="Change password">
          <FormSection title="Change password" description="Use at least 10 characters. You stay signed in on this device.">
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField name="currentPassword" label="Current password" type="password" autoComplete="current-password" required />
              <TextField name="newPassword" label="New password" type="password" autoComplete="new-password" minLength={10} required />
              <TextField name="confirmPassword" label="Confirm new password" type="password" autoComplete="new-password" required />
            </div>
          </FormSection>
        </AdminForm>
      </div>
    </>
  );
}
