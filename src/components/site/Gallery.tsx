"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/format";

export type GalleryImage = { id: number; title: string; alt: string; image: string };

// Bento rhythm for a 4-column grid: 9 tiles fill 4 rows exactly (desktop).
const SPANS = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "md:row-span-2",
  "",
  "md:col-span-2",
  "",
  "md:col-span-2",
  "md:col-span-2",
];

export function Gallery({ items }: { items: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i == null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const current = index != null ? items[index] : null;

  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4 md:gap-4">
        {items.map((item, i) => (
          <li key={item.id} className={cn("group relative overflow-hidden rounded-3xl bg-ink-100", SPANS[i % SPANS.length], i === 0 && "col-span-2 row-span-2")}>
            <button type="button" onClick={() => open(i)} className="absolute inset-0 text-left" aria-label={`Open photo: ${item.title}`}>
              <SmartImage
                src={item.image}
                alt={item.alt || item.title}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.07]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              <span className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2 text-white">
                <span className="text-sm font-semibold drop-shadow sm:text-base">{item.title}</span>
                <Expand className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink-950/90 backdrop:backdrop-blur-sm"
        aria-label={current?.title ?? "Photo"}
      >
        {current && (
          <figure className="relative w-[min(92vw,72rem)]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-ink-900">
              <SmartImage src={current.image} alt={current.alt || current.title} fill sizes="92vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-sm font-medium text-white">
              {current.title} <span className="text-ink-300">· {index! + 1} / {items.length}</span>
            </figcaption>
            <button type="button" onClick={close} className="absolute -top-3 -right-3 grid size-11 place-items-center rounded-full bg-white text-ink-950 shadow-lift" aria-label="Close">
              <X className="size-5" />
            </button>
            {items.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink-950" aria-label="Previous photo">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink-950" aria-label="Next photo">
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
