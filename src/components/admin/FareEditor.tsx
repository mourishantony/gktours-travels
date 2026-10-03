"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { Fare } from "@/db/schema";
import { useFieldError } from "./AdminForm";

export type FleetOption = { id: number; name: string; category: string; seats: number };

/** Editable per-vehicle fare rows, serialised into a hidden `fares` JSON field. */
export function FareEditor({ defaultValue, fleet }: { defaultValue: Fare[]; fleet: FleetOption[] }) {
  const [rows, setRows] = useState<Fare[]>(defaultValue);
  const error = useFieldError("fares");

  const update = (i: number, patch: Partial<Fare>) => setRows((r) => r.map((row, j) => (j === i ? { ...row, ...patch } : row)));

  function pickVehicle(i: number, id: string) {
    const v = fleet.find((f) => String(f.id) === id);
    if (!v) return update(i, { vehicleId: null });
    update(i, { vehicleId: v.id, label: v.name, type: v.category, seats: `${Math.max(v.seats - 1, 1)}+1` });
  }

  const input = "w-full rounded-lg border border-ink-200 px-2.5 py-2 text-sm focus:border-ink-900 focus:outline-none";

  return (
    <div>
      <input type="hidden" name="fares" value={JSON.stringify(rows.filter((r) => r.label.trim() || r.price))} />
      <div className="relative overflow-x-auto rounded-xl border border-ink-100">
        <table className="w-full min-w-[44rem] text-sm">
          <thead className="bg-ink-50 text-left text-xs font-semibold text-ink-600">
            <tr>
              <th className="px-3 py-2">Fleet vehicle</th>
              <th className="px-3 py-2">Display name</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Seats</th>
              <th className="px-3 py-2">Fare (₹)</th>
              <th className="px-3 py-2">
                <span className="sr-only">Remove</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {rows.map((row, i) => (
              <tr key={i}>
                <td className="px-3 py-2">
                  <select aria-label="Fleet vehicle" value={row.vehicleId ?? ""} onChange={(e) => pickVehicle(i, e.target.value)} className={input}>
                    <option value="">Custom</option>
                    {fleet.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-2">
                  <input aria-label="Display name" value={row.label} onChange={(e) => update(i, { label: e.target.value })} className={input} maxLength={80} />
                </td>
                <td className="px-3 py-2">
                  <input aria-label="Type" value={row.type} onChange={(e) => update(i, { type: e.target.value })} className={input} placeholder="Sedan" maxLength={40} />
                </td>
                <td className="w-24 px-3 py-2">
                  <input aria-label="Seats" value={row.seats} onChange={(e) => update(i, { seats: e.target.value })} className={input} placeholder="4+1" maxLength={10} />
                </td>
                <td className="w-32 px-3 py-2">
                  <input
                    aria-label="Fare"
                    type="number"
                    min={1}
                    value={row.price || ""}
                    onChange={(e) => update(i, { price: Number(e.target.value) || 0 })}
                    className={input}
                  />
                </td>
                <td className="w-12 px-3 py-2 text-right">
                  <button type="button" onClick={() => setRows((r) => r.filter((_, j) => j !== i))} className="rounded-lg p-2 text-ink-400 hover:bg-red-50 hover:text-red-600" aria-label={`Remove ${row.label || "row"}`}>
                    <Trash2 className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-center text-ink-500">
                  No fares yet — add a vehicle row.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setRows((r) => [...r, { label: "", type: "", seats: "", price: 0, vehicleId: null }])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 px-3.5 py-2 text-sm font-semibold text-ink-900 hover:border-ink-900"
        >
          <Plus className="size-4" aria-hidden="true" /> Add vehicle fare
        </button>
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </div>
    </div>
  );
}
