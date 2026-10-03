/**
 * Booking/contact form model + validation shared by the browser (instant
 * feedback) and the server action (authoritative). Dependency-free on purpose
 * so it adds nothing to the client bundle.
 */
export const TRIP_TYPES = [
  { value: "local", label: "Local (hourly)" },
  { value: "outstation-day", label: "Outstation · day basis" },
  { value: "outstation-km", label: "Outstation · km basis" },
  { value: "airport", label: "Airport transfer" },
  { value: "tour", label: "Tour package" },
  { value: "corporate", label: "Corporate" },
] as const;

export type TripType = (typeof TRIP_TYPES)[number]["value"];

export type BookingValues = {
  tripType: string;
  pickup: string;
  drop: string;
  travelDate: string;
  travelTime: string;
  returnDate: string;
  vehicle: string;
  passengers: string;
  packageRef: string;
  name: string;
  phone: string;
  email: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof BookingValues, string>>;

export type FormState =
  | { status: "idle" }
  | { status: "success"; reference: string; whatsappUrl: string | null }
  | { status: "error"; message: string; fieldErrors?: FieldErrors; whatsappUrl?: string | null };

export const LIMITS = { short: 120, long: 1500 } as const;

const PHONE = /^\+?[\d\s-]{10,16}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function validateBooking(v: BookingValues, kind: "booking" | "contact"): FieldErrors {
  const e: FieldErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!PHONE.test(v.phone.trim()) || v.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid 10-digit mobile number.";
  if (v.email && !EMAIL.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (kind === "contact") {
    if (!v.tripType) e.tripType = "Choose a service.";
    if (v.message.trim().length < 5) e.message = "Tell us a little about your trip.";
  } else {
    if (!TRIP_TYPES.some((t) => t.value === v.tripType)) e.tripType = "Choose a trip type.";
    if (v.pickup.trim().length < 2) e.pickup = "Where should we pick you up?";
    if (v.tripType !== "local" && v.drop.trim().length < 2) e.drop = "Where are you going?";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.travelDate)) e.travelDate = "Pick a travel date.";
    else if (v.travelDate < todayISO()) e.travelDate = "Travel date can't be in the past.";
    if (!/^\d{2}:\d{2}$/.test(v.travelTime)) e.travelTime = "Pick a pickup time.";
    if (v.returnDate && v.returnDate < v.travelDate) e.returnDate = "Return must be on or after the travel date.";
    const pax = Number(v.passengers || "0");
    if (v.passengers && (!Number.isInteger(pax) || pax < 1 || pax > 60)) e.passengers = "Enter 1–60 passengers.";
  }
  for (const key of Object.keys(v) as (keyof BookingValues)[]) {
    const max = key === "message" ? LIMITS.long : LIMITS.short;
    if (v[key].length > max && !e[key]) e[key] = `Keep this under ${max} characters.`;
  }
  return e;
}

export function readBookingForm(form: FormData): BookingValues {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  return {
    tripType: get("tripType"),
    pickup: get("pickup"),
    drop: get("drop"),
    travelDate: get("travelDate"),
    travelTime: get("travelTime"),
    returnDate: get("returnDate"),
    vehicle: get("vehicle"),
    passengers: get("passengers"),
    packageRef: get("packageRef"),
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    message: get("message"),
  };
}

export function tripLabel(value: string) {
  return TRIP_TYPES.find((t) => t.value === value)?.label ?? value;
}

/** Human-readable summary used for the WhatsApp hand-off message. */
function prettyDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
}

function prettyTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** WhatsApp message sent from the customer to the business with the full booking details. */
export function bookingSummary(v: BookingValues, businessName: string, reference?: string) {
  // Blocks are separated by a blank line; empty optional fields are dropped.
  const blocks = [
    [`Hi ${businessName}, I would like to book a ride.`, reference && `*Booking ref: ${reference}*`],
    [
      v.packageRef && `Package: ${v.packageRef}`,
      v.tripType && `Trip type: ${tripLabel(v.tripType)}`,
      v.pickup && `Pickup: ${v.pickup}`,
      v.drop && `Drop: ${v.drop}`,
      v.travelDate && `Date: ${prettyDate(v.travelDate)}${v.travelTime ? ` at ${prettyTime(v.travelTime)}` : ""}`,
      v.returnDate && `Return: ${prettyDate(v.returnDate)}`,
      v.vehicle && `Vehicle: ${v.vehicle}`,
      v.passengers && `Passengers: ${v.passengers}`,
    ],
    [`Name: ${v.name}`, `Phone: ${v.phone}`, v.email && `Email: ${v.email}`, v.message && `Notes: ${v.message}`],
  ];
  return blocks
    .map((block) => block.filter(Boolean).join("\n"))
    .filter(Boolean)
    .join("\n\n");
}
