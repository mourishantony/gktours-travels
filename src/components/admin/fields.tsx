"use client";

import type { ComponentProps, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useFieldError } from "./AdminForm";
import { cn } from "@/lib/format";

const control = (invalid?: boolean, extra?: string) =>
  cn(
    "block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-950 placeholder:text-ink-400 transition-colors focus:border-ink-900 focus:ring-4 focus:ring-saffron-200/60 focus:outline-none disabled:bg-ink-50 disabled:text-ink-400",
    invalid ? "border-red-400" : "border-ink-200 hover:border-ink-300",
    extra,
  );

function Wrap({ name, label, hint, children, className, required }: { name: string; label: string; hint?: ReactNode; children: ReactNode; className?: string; required?: boolean }) {
  const error = useFieldError(name);
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={`f-${name}`} className="text-sm font-semibold text-ink-800">
        {label}
        {required && <span className="text-saffron-600"> *</span>}
      </label>
      {children}
      {error ? <p className="text-xs font-medium text-red-600">{error}</p> : hint ? <p className="text-xs text-ink-500">{hint}</p> : null}
    </div>
  );
}

type Base = { name: string; label: string; hint?: ReactNode; className?: string };

export function TextField({ name, label, hint, className, required, ...rest }: Base & Omit<ComponentProps<"input">, "name">) {
  const error = useFieldError(name);
  return (
    <Wrap name={name} label={label} hint={hint} className={className} required={required}>
      <input id={`f-${name}`} name={name} aria-invalid={error ? true : undefined} className={control(!!error)} {...rest} />
    </Wrap>
  );
}

export function NumberField(props: Base & Omit<ComponentProps<"input">, "name" | "type">) {
  return <TextField type="number" inputMode="numeric" min={0} step={1} {...props} />;
}

export function TextAreaField({ name, label, hint, className, required, ...rest }: Base & Omit<ComponentProps<"textarea">, "name">) {
  const error = useFieldError(name);
  return (
    <Wrap name={name} label={label} hint={hint} className={className} required={required}>
      <textarea id={`f-${name}`} name={name} rows={4} aria-invalid={error ? true : undefined} className={control(!!error, "resize-y")} {...rest} />
    </Wrap>
  );
}

export function SelectField({
  name,
  label,
  hint,
  className,
  options,
  required,
  ...rest
}: Base & { options: Array<{ value: string | number; label: string }> } & Omit<ComponentProps<"select">, "name">) {
  const error = useFieldError(name);
  return (
    <Wrap name={name} label={label} hint={hint} className={className} required={required}>
      <div className="relative">
        <select id={`f-${name}`} name={name} aria-invalid={error ? true : undefined} className={control(!!error, "appearance-none pr-9")} {...rest}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
      </div>
    </Wrap>
  );
}

export function CheckboxField({ name, label, hint, defaultChecked, className }: Base & { defaultChecked?: boolean }) {
  return (
    <label className={cn("flex cursor-pointer items-start gap-3 rounded-xl border border-ink-100 bg-white p-3.5 hover:border-ink-300", className)}>
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-0.5 size-4 rounded accent-ink-900" />
      <span>
        <span className="block text-sm font-semibold text-ink-900">{label}</span>
        {hint && <span className="block text-xs text-ink-500">{hint}</span>}
      </span>
    </label>
  );
}

export function FormSection({ title, description, children, aside }: { title: string; description?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="rounded-2xl border border-ink-100 bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-sans text-base font-bold text-ink-950">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-ink-500">{description}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
