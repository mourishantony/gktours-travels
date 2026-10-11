import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/site/PageHeader";
import credits from "@/data/image-credits.json";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Attribution for the freely licensed photographs used on the GK Tours & Travels website.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <>
      <PageHeader title="Photo credits" intro="These destination and vehicle photographs are used under free licences from Wikimedia Commons. Thank you to the photographers." crumbs={[{ label: "Photo credits" }]} />
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {credits.map((c) => (
              <li key={c.file} className="flex min-w-0 gap-4 rounded-3xl border border-ink-100 bg-white p-4 shadow-soft">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                  <Image src={c.file} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 text-sm">
                  <p className="truncate font-semibold text-ink-950" title={c.title}>
                    {c.title.replace(/\.(jpe?g|png|webp)$/i, "")}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-ink-600">By {c.author.replace(/\s+/g, " ").trim() || "unknown"}</p>
                  <p className="mt-1 flex flex-wrap gap-x-3 text-xs">
                    {c.licenseUrl ? (
                      <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="text-ink-900 underline underline-offset-2">
                        {c.license}
                      </a>
                    ) : (
                      <span>{c.license}</span>
                    )}
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-ink-900 underline underline-offset-2">
                      Source
                    </a>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-500">Images have been resized, cropped or extended and re-encoded for the web. Licences apply to the original works and these adaptations.</p>
        </div>
      </section>
    </>
  );
}
