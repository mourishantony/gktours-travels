import type { Vehicle } from "@/db/schema";
import type { TariffTab } from "./content";
import { formatINR } from "./format";

export type PublicVehicle = Pick<
  Vehicle,
  "id" | "slug" | "name" | "category" | "bodyStyle" | "seats" | "ac" | "description" | "image" | "local" | "outstationKm" | "outstationDay" | "airport" | "featured"
>;

export type TariffView = { price: number; unit: string; rows: Array<[string, string]>; note?: string };

/** Presentation model for one vehicle under one tariff type (null = not offered). */
export function tariffView(v: PublicVehicle, tab: TariffTab): TariffView | null {
  switch (tab) {
    case "local":
      return v.local
        ? {
            price: v.local.price10h,
            unit: "10 hrs package",
            rows: [
              ["Free km", `${v.local.freeKm} km`],
              ["Extra hour", formatINR(v.local.extraHour)],
              ["Extra km", `${formatINR(v.local.extraKm)}/km`],
            ],
            note: v.local.has8h ? "8-hr package also available — fare on request" : undefined,
          }
        : null;
    case "outstation-day":
      return v.outstationDay
        ? {
            price: v.outstationDay.perDay,
            unit: "per day, incl. driver bata",
            rows: [
              ...(v.outstationDay.rentPerDay ? ([["Rent / day", formatINR(v.outstationDay.rentPerDay)]] as Array<[string, string]>) : []),
              ["Free km / day", `${v.outstationDay.freeKmPerDay} km`],
              ["Extra km", `${formatINR(v.outstationDay.extraKm)}/km`],
            ],
          }
        : null;
    case "outstation-km":
      return v.outstationKm
        ? {
            price: v.outstationKm.minFare,
            unit: `minimum per day (${v.outstationKm.minKmPerDay} km)`,
            rows: [
              ["Min km / day", `${v.outstationKm.minKmPerDay} km`],
              ["Fare / km", formatINR(v.outstationKm.perKm)],
              ["Driver bata / day", formatINR(v.outstationKm.driverBata)],
            ],
          }
        : null;
    case "airport": {
      const a = airportView(v);
      if (!a) return null;
      const rows: Array<[string, string]> = [];
      if (a.hotel) {
        rows.push([`Airport → hotel · first ${a.hotel.km} km`, formatINR(a.hotel.fare)]);
        rows.push([`Beyond ${a.hotel.km} km`, a.hotel.extraKm ? `${formatINR(a.hotel.extraKm)}/km` : "Extra"]);
      }
      for (const r of a.routes) rows.push([`Airport → ${r.place}`, formatINR(r.fare)]);
      const hotelFirst = a.hotel && (!a.routes.length || a.hotel.fare <= a.routes[0].fare);
      return {
        price: hotelFirst ? a.hotel!.fare : a.routes[0].fare,
        unit: hotelFirst ? `first ${a.hotel!.km} km to hotel` : "one-way fixed fare",
        rows,
      };
    }
  }
}

/**
 * Airport transfer details: the airport → hotel flat fare (beyond its distance, extra km are
 * billed at the vehicle's local extra-km rate) and any fixed-fare routes such as Isha Yoga Center.
 */
export function airportView(v: PublicVehicle) {
  const a = v.airport;
  if (!a || (!a.hotel && !a.routes.length)) return null;
  return {
    hotel: a.hotel ? { ...a.hotel, extraKm: v.local?.extraKm ?? v.outstationKm?.perKm ?? null } : null,
    routes: a.routes.map((r) => ({ place: r.replace(/^Coimbatore Airport To /i, ""), fare: a.fare })),
  };
}

export function acLabel(ac: Vehicle["ac"]) {
  return ac === "ac" ? "A/C" : ac === "non-ac" ? "Non A/C" : null;
}

/** Lowest-priced tariff of one type across the fleet (for "from ₹…" teasers). */
export function cheapestTariff(vehicles: PublicVehicle[], tab: TariffTab) {
  let best: TariffView | null = null;
  for (const v of vehicles) {
    const t = tariffView(v, tab);
    if (t && t.price > 0 && (!best || t.price < best.price)) best = t;
  }
  return best;
}

export function minPrice(vehicles: PublicVehicle[], tab: TariffTab) {
  return cheapestTariff(vehicles, tab)?.price ?? null;
}
