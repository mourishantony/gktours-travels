import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";

export type Crumb = { href?: string; label: string };

export function PageHeader({
  title,
  intro,
  eyebrow,
  image,
  crumbs = [],
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: string;
  image?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  const trail: Crumb[] = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <header className="relative isolate overflow-hidden bg-ink-950 pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
      {image && <SmartImage src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-70" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/20" aria-hidden="true" />
      <div className="container-x">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-200">
            {trail.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5 text-ink-400" aria-hidden="true" />}
                {c.href && i < trail.length - 1 ? (
                  <Link href={c.href} className="hover:text-saffron-300">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-saffron-300 uppercase">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-100 sm:text-lg">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
