"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { Branch } from "@/db/schema";
import { useFieldError } from "./AdminForm";

/** Editable branch-office rows, serialised into a hidden `branches` JSON field. */
export function BranchEditor({ defaultValue }: { defaultValue: Branch[] }) {
  const [rows, setRows] = useState<Branch[]>(defaultValue);
  const error = useFieldError("branches");

  const update = (i: number, patch: Partial<Branch>) => setRows((r) => r.map((row, j) => (j === i ? { ...row, ...patch } : row)));
  const input = "w-full rounded-lg border border-ink-200 px-2.5 py-2 text-sm focus:border-ink-900 focus:outline-none";

  return (
    <div>
      <input type="hidden" name="branches" value={JSON.stringify(rows.filter((r) => r.name.trim() || r.address.trim()))} />
      <div className="relative overflow-x-auto rounded-xl border border-ink-100">
        <table className="w-full min-w-[40rem] text-sm">
          <thead className="bg-ink-50 text-left text-xs font-semibold text-ink-600">
            <tr>
              <th className="px-3 py-2">Branch town</th>
              <th className="px-3 py-2">Address</th>
              <th className="px-3 py-2">Phone (optional)</th>
              <th className="px-3 py-2">
                <span className="sr-only">Remove</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {rows.map((row, i) => (
              <tr key={i}>
                <td className="w-44 px-3 py-2">
                  <input aria-label="Branch town" value={row.name} onChange={(e) => update(i, { name: e.target.value })} className={input} placeholder="Mettupalayam" maxLength={60} />
                </td>
                <td className="px-3 py-2">
                  <input
                    aria-label="Address"
                    value={row.address}
                    onChange={(e) => update(i, { address: e.target.value })}
                    className={input}
                    placeholder="Door no., street, area, town – PIN"
                    maxLength={300}
                  />
                </td>
                <td className="w-48 px-3 py-2">
                  <input aria-label="Phone" type="tel" value={row.phone} onChange={(e) => update(i, { phone: e.target.value })} className={input} placeholder="Same as main number" />
                </td>
                <td className="w-12 px-3 py-2 text-right">
                  <button
                    type="button"
                    onClick={() => setRows((r) => r.filter((_, j) => j !== i))}
                    className="rounded-lg p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
                    aria-label={`Remove ${row.name || "branch"}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-3 py-6 text-center text-ink-500">
                  No branches — only the head office is shown.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setRows((r) => [...r, { name: "", address: "", phone: "" }])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 px-3.5 py-2 text-sm font-semibold text-ink-900 hover:border-ink-900"
        >
          <Plus className="size-4" aria-hidden="true" /> Add branch
        </button>
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </div>
    </div>
  );
}
