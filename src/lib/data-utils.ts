import type { Tour } from "@/db/schema";

/** Admin override if set, otherwise the cheapest published fare. */
export function tourStartingPrice(t: Pick<Tour, "startingPrice" | "fares">) {
  if (t.startingPrice) return t.startingPrice;
  const prices = t.fares.map((f) => f.price).filter((p) => p > 0);
  return prices.length ? Math.min(...prices) : null;
}
