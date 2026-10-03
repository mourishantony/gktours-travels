import { cn } from "@/lib/format";

type BodyStyle = "sedan" | "suv" | "van";

/* Original, model-agnostic side-profile illustrations used until the admin
   uploads real photos of each vehicle. */
const BODIES: Record<BodyStyle, { body: string; glass: string; wheels: [number, number] }> = {
  sedan: {
    body: "M18 92c0-9 6-14 16-16l30-6 28-20c6-4 12-6 20-6h62c9 0 16 3 22 9l20 19 34 6c11 2 18 8 18 18v10c0 4-3 6-6 6H24c-4 0-6-2-6-6z",
    glass: "M98 70l20-16c4-3 8-4 13-4h22v20zm62 0V50h22c6 0 10 2 14 6l14 14z",
    wheels: [76, 216],
  },
  suv: {
    body: "M14 98V46c0-9 5-15 14-15l152-1c9 0 15 3 21 10l22 24 40 6c12 2 19 9 19 20v8c0 4-3 7-7 7H21c-4 0-7-3-7-7z",
    glass: "M30 62V44c0-4 2-6 6-6h50v24zm64 0V38h56v24zm64 0V38h22c5 0 9 2 12 6l15 18z",
    wheels: [70, 226],
  },
  van: {
    body: "M14 96V52c0-10 6-16 16-16h186c10 0 16 4 22 12l20 26 12 4c8 3 12 8 12 16v6c0 5-3 8-7 8H22c-5 0-8-3-8-8z",
    glass: "M30 70V52c0-3 2-5 5-5h40v23zm55 0V47h44v23zm54 0V47h44v23zm54 0V47h22c5 0 8 2 11 6l14 17z",
    wheels: [70, 230],
  },
};

export function VehicleIllustration({ bodyStyle, className }: { bodyStyle: BodyStyle; className?: string }) {
  const s = BODIES[bodyStyle] ?? BODIES.sedan;
  return (
    <svg viewBox="0 0 300 130" aria-hidden="true" className={cn("h-auto w-full", className)}>
      <ellipse cx="150" cy="118" rx="132" ry="7" className="fill-ink-900/10" />
      <path d={s.body} className="fill-ink-800" />
      <path d={s.glass} className="fill-ink-200/80" />
      <path d="M30 88h240" className="stroke-saffron-500" strokeWidth="3" strokeLinecap="round" />
      {s.wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy={104} r={17} className="fill-ink-950" />
          <circle cx={x} cy={104} r={8} className="fill-ink-300" />
        </g>
      ))}
      <rect x="266" y="78" width="10" height="6" rx="3" className="fill-saffron-300" />
    </svg>
  );
}
