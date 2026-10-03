import { cn } from "@/lib/format";

/** GK monogram: a road curving up toward a rising sun, set in a rounded tile. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("shrink-0", className)}>
      <rect width="48" height="48" rx="14" className="fill-ink-900" />
      <circle cx="33" cy="15" r="6" className="fill-saffron-400" />
      <path d="M6 40c9-2 15-6 19-12s9-9 17-10" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-saffron-500" />
      <path d="M6 40c9-2 15-6 19-12s9-9 17-10" fill="none" strokeWidth="1.2" strokeDasharray="2.5 3" strokeLinecap="round" className="stroke-ink-900" />
      <text x="8" y="23" fontFamily="var(--font-fraunces), Georgia, serif" fontWeight="700" fontSize="15" className="fill-white">
        GK
      </text>
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-10" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.35rem] font-semibold tracking-tight", tone === "light" ? "text-white" : "text-ink-900")}>
          GK <span className="text-saffron-500">Tours</span>
        </span>
        <span className={cn("mt-1 text-[0.6rem] font-semibold tracking-[0.32em] uppercase", tone === "light" ? "text-ink-200" : "text-ink-500")}>
          &amp; Travels
        </span>
      </span>
    </span>
  );
}
