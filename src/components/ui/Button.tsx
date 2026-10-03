import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "dark" | "outline" | "ghost" | "glass" | "whatsapp";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-saffron-500 text-ink-950 shadow-glow hover:bg-saffron-400 hover:-translate-y-0.5",
  dark: "bg-ink-900 text-white hover:bg-ink-800 hover:-translate-y-0.5 shadow-soft",
  outline: "border border-ink-200 bg-white text-ink-900 hover:border-ink-900 hover:-translate-y-0.5",
  ghost: "text-ink-700 hover:bg-ink-50",
  glass: "border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:-translate-y-0.5",
  whatsapp: "bg-whatsapp text-white hover:brightness-110 hover:-translate-y-0.5 shadow-soft",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = { variant?: Variant; size?: Size; icon?: ReactNode; children: ReactNode; className?: string };

export function ButtonLink({ href, variant, size, icon, children, className, ...rest }: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const external = typeof href === "string" && /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    const isWeb = (href as string).startsWith("http");
    return (
      <a
        href={href as string}
        className={buttonClass(variant, size, className)}
        {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(rest as ComponentProps<"a">)}
      >
        {icon}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      {children}
    </Link>
  );
}

export function Button({ variant, size, icon, children, className, ...rest }: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      {children}
    </button>
  );
}
