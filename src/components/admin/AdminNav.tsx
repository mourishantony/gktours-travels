"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CarFront,
  FolderTree,
  HelpCircle,
  Images,
  Inbox,
  LayoutDashboard,
  Map,
  Menu,
  MessageSquareQuote,
  Settings,
  TicketPercent,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/format";

const ICONS: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  bookings: Inbox,
  vehicles: CarFront,
  categories: FolderTree,
  tours: Map,
  offers: TicketPercent,
  gallery: Images,
  faqs: HelpCircle,
  testimonials: MessageSquareQuote,
  settings: Settings,
};

export type NavItem = { key: string; href: string; label: string; badge?: number };

export function AdminNav({ items, base, footer }: { items: NavItem[]; base: string; footer: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === base ? pathname === base : pathname === href || pathname.startsWith(`${href}/`));

  const list = (
    <ul className="space-y-0.5">
      {items.map((item) => {
        const Icon = ICONS[item.key] ?? LayoutDashboard;
        const active = isActive(item.href);
        return (
          <li key={item.key}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-white/10 text-white" : "text-ink-300 hover:bg-white/5 hover:text-white",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon className={cn("size-4.5", active && "text-saffron-300")} aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
              {item.badge ? <span className="rounded-full bg-saffron-500 px-2 py-0.5 text-[0.7rem] font-bold text-ink-950">{item.badge}</span> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-ink-100 bg-white px-4 py-3 lg:hidden">
        <span className="font-display text-lg font-semibold text-ink-950">GK Admin</span>
        <button type="button" onClick={() => setOpen(true)} className="rounded-lg p-2 hover:bg-ink-50" aria-label="Open menu">
          <Menu className="size-5" />
        </button>
      </div>

      {open && <div className="fixed inset-0 z-40 bg-ink-950/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-ink-950 p-4 transition-transform lg:sticky lg:top-0 lg:h-svh lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-2 pt-1 pb-6">
          <span>
            <span className="block font-display text-xl font-semibold text-white">
              GK <span className="text-saffron-400">Admin</span>
            </span>
            <span className="text-xs text-ink-400">Tours &amp; Travels</span>
          </span>
          <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-ink-300 hover:bg-white/10 lg:hidden" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>
        <nav aria-label="Admin" className="flex-1 overflow-y-auto">
          {list}
        </nav>
        <div className="border-t border-white/10 pt-4">{footer}</div>
      </aside>
    </>
  );
}
