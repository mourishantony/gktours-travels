import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import type { CategoryWithStats } from "@/lib/data";
import { destinationImage } from "@/lib/destinations";
import { cn, formatINR, pluralize } from "@/lib/format";

export function durationLabel(c: Pick<CategoryWithStats, "days" | "kind">) {
  if (c.days) return pluralize(c.days, "day");
  return c.kind === "temple" ? "Temple tour" : "Tour";
}

export function CategoryCard({ category: c, size = "md", priority = false }: { category: CategoryWithStats; size?: "md" | "lg"; priority?: boolean }) {
  return (
    <Link
      href={`/tours/${c.slug}`}
      className={cn(
        "group relative flex flex-col justify-end overflow-hidden rounded-4xl bg-ink-900 p-6 text-white",
        size === "lg" ? "min-h-[26rem]" : "min-h-[19rem]",
      )}
    >
      <SmartImage
        src={c.image || destinationImage(c.name, c.summary)}
        alt=""
        fill
        priority={priority}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/35 to-ink-950/5" aria-hidden="true" />
      <span className="absolute top-5 left-5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink-900">{durationLabel(c)}</span>
      <span className="absolute top-5 right-5 grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-saffron-500 group-hover:text-ink-950">
        <ArrowUpRight className="size-5" aria-hidden="true" />
      </span>
      <div className="relative">
        <h3 className={cn("font-semibold", size === "lg" ? "text-3xl" : "text-2xl")}>{c.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink-100">{c.summary}</p>
        <p className="mt-4 flex items-center gap-3 text-sm">
          <span className="font-semibold">{pluralize(c.routeCount, "route")}</span>
          {c.startingPrice != null && (
            <>
              <span className="size-1 rounded-full bg-ink-300" aria-hidden="true" />
              <span>
                from <strong className="font-display text-lg text-saffron-300">{formatINR(c.startingPrice)}</strong>
              </span>
            </>
          )}
        </p>
      </div>
    </Link>
  );
}
