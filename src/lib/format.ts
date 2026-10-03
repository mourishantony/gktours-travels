/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function formatINR(value: number | null | undefined) {
  return value == null ? "—" : `₹${inr.format(value)}`;
}

export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

/** tel: link for an Indian number entered in any common format. */
export function telHref(phone: string) {
  const d = digitsOnly(phone);
  if (!d) return null;
  return `tel:+${d.length === 10 ? `91${d}` : d}`;
}

/** wa.me deep link with an optional prefilled message. */
export function whatsappHref(number: string, message?: string) {
  const d = digitsOnly(number);
  if (!d) return null;
  const full = d.length === 10 ? `91${d}` : d;
  return `https://wa.me/${full}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export function mapsEmbedSrc(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function pluralize(n: number, one: string, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}
