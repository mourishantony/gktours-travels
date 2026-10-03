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
    case "airport":
      return v.airport
        ? {
            price: v.airport.fare,
            unit: "one-way fixed fare",
            rows: v.airport.routes.map((r) => ["Route", r.replace(/^Coimbatore Airport To /i, "Airport → ")] as [string, string]),
          }
        : null;
  }
}

export function acLabel(ac: Vehicle["ac"]) {
  return ac === "ac" ? "A/C" : ac === "non-ac" ? "Non A/C" : null;
}

export function minPrice(vehicles: PublicVehicle[], tab: TariffTab) {
  const prices = vehicles.map((v) => tariffView(v, tab)?.price).filter((p): p is number => typeof p === "number" && p > 0);
  return prices.length ? Math.min(...prices) : null;
}
