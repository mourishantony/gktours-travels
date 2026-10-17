import { cn } from "@/lib/format";
import { LOGO_PATHS, LOGO_VIEWBOX, ROAD_DASH } from "./logo-paths";

type Tone = "dark" | "light";

/** GK car mark: roofline + navy G + red road K. "light" swaps navy for white on dark backgrounds. */
export function LogoMark({ className, tone = "dark" }: { className?: string; tone?: Tone }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} aria-hidden="true" className={cn("h-11 w-auto shrink-0", className)}>
      <g className={tone === "light" ? "fill-white" : "fill-ink-900"}>
        <path d={LOGO_PATHS.roof} />
        <path d={LOGO_PATHS.window} />
        <path d={LOGO_PATHS.g} />
      </g>
      <g className="fill-brand-red">
        {LOGO_PATHS.k.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path d={LOGO_PATHS.road} fill="none" className="stroke-white" {...ROAD_DASH} />
    </svg>
  );
}

/** Double rule flanking the wordmark in the stacked logo. */
function Rule({ className }: { className?: string }) {
  return (
    <span className={cn("flex w-7 flex-col gap-[3px]", className)} aria-hidden="true">
      <span className="h-[2px] rounded-full bg-current" />
      <span className="h-[2px] rounded-full bg-current" />
    </span>
  );
}

export function Logo({ className, tone = "dark", layout = "inline" }: { className?: string; tone?: Tone; layout?: "inline" | "stacked" }) {
  const light = tone === "light";
  const wordmark = (
    <>
      Tours <span className="text-brand-red">&amp;</span> Travels
    </>
  );

  if (layout === "stacked") {
    return (
      <span className={cn("inline-flex flex-col items-center", className)}>
        <LogoMark tone={tone} className="h-20" />
        <span className={cn("mt-2 flex items-center gap-2.5", light ? "text-white" : "text-ink-900")}>
          <Rule />
          <span className="text-xl leading-none font-extrabold tracking-[0.04em] uppercase">{wordmark}</span>
          <Rule />
        </span>
        <span className="mt-2 flex items-center gap-2.5">
          <span className="h-0.5 w-6 rounded-full bg-brand-red" aria-hidden="true" />
          <span className={cn("font-script text-lg leading-none font-semibold", light ? "text-ink-100" : "text-ink-700")}>Safe Journey, Happy Memories</span>
          <span className="h-0.5 w-6 rounded-full bg-brand-red" aria-hidden="true" />
        </span>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3", className)}>
      <LogoMark tone={tone} className="h-10 sm:h-11" />
      <span className={cn("flex flex-col border-l pl-2.5 leading-none sm:pl-3", light ? "border-white/25" : "border-ink-200")}>
        <span className={cn("text-[0.8rem] font-extrabold tracking-[0.04em] whitespace-nowrap uppercase sm:text-[0.95rem]", light ? "text-white" : "text-ink-900")}>
          {wordmark}
        </span>
        <span className={cn("mt-1 font-script text-[0.8rem] font-semibold whitespace-nowrap sm:text-[0.95rem]", light ? "text-ink-100" : "text-ink-600")}>
          Safe Journey, Happy Memories
        </span>
      </span>
    </span>
  );
}
