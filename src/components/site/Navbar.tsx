"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { NAV_LINKS } from "@/lib/content";
import { cn } from "@/lib/format";

export function Navbar({ callHref, whatsappUrl, phoneLabel }: { callHref: string; whatsappUrl: string | null; phoneLabel: string }) {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const transparent = overHero && !scrolled && !open;

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        transparent ? "bg-transparent py-4" : "border-b border-ink-100/80 bg-white/90 py-2.5 shadow-[0_8px_30px_-20px_rgb(14_24_52/0.35)] backdrop-blur-xl",
      )}
    >
      <nav className="container-x flex items-center justify-between gap-6" aria-label="Main">
        <Link href="/" className="relative z-10 rounded-xl" aria-label="GK Tours & Travels — home">
          <Logo tone={transparent ? "light" : "dark"} />
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                  transparent ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-ink-700 hover:bg-ink-50 hover:text-ink-950",
                  pathname !== "/" && l.href === `/${pathname.split("/")[1]}` && "bg-ink-50 text-ink-950",
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden items-center gap-2 md:flex xl:ml-0">
          <a
            href={callHref}
            className={cn(
              "hidden items-center gap-2 whitespace-nowrap xl:flex rounded-full px-3 py-2 text-sm font-semibold transition-colors",
              transparent ? "text-white hover:bg-white/10" : "text-ink-900 hover:bg-ink-50",
            )}
          >
            <Phone className="size-4" aria-hidden="true" />
            {phoneLabel}
          </a>
          <Link href="/book" className={buttonClass("primary", "md")}>
            Book your ride
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "relative z-10 grid size-11 place-items-center rounded-full xl:hidden cursor-pointer touch-manipulation select-none",
            transparent ? "bg-white/10 text-white backdrop-blur" : "bg-ink-50 text-ink-900",
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

    </header>

      {/* Mobile sheet — rendered outside <header>: the header's backdrop-filter would otherwise
          become the containing block and trap this fixed overlay inside the header bar. */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-[45] overflow-y-auto overscroll-contain bg-white transition-[opacity,visibility] duration-300 xl:hidden",
          open ? "visible opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none",
        )}
      >
        <div className="container-x flex min-h-full flex-col pt-24 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <ul className="flex flex-col divide-y divide-ink-100">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} className={cn("transition-all duration-500", open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")} style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}>
                <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 font-display text-2xl text-ink-950">
                  {l.label}
                  <span className="text-saffron-500" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <Link href="/book" onClick={() => setOpen(false)} className={buttonClass("primary", "lg")}>
              Book your ride
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={callHref} onClick={() => setOpen(false)} className={buttonClass("dark", "lg")}>
                <Phone className="size-4" aria-hidden="true" /> Call
              </a>
              {whatsappUrl ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg")}>
                  <WhatsAppIcon className="size-5" /> WhatsApp
                </a>
              ) : (
                <Link href="/#contact" onClick={() => setOpen(false)} className={buttonClass("outline", "lg")}>
                  Contact
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
