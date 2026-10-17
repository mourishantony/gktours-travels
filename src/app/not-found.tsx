import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-ink-950 px-6 text-center text-white">
      <div>
        <Link href="/" className="inline-block" aria-label="GK Tours & Travels — home">
          <Logo tone="light" layout="stacked" />
        </Link>
        <p className="mt-12 font-display text-8xl font-semibold text-saffron-400">404</p>
        <h1 className="mt-4 text-3xl font-semibold">This road doesn&apos;t lead anywhere</h1>
        <p className="mt-3 text-ink-200">The page you&apos;re looking for has moved or no longer exists.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-12 items-center rounded-full bg-saffron-500 px-6 font-semibold text-ink-950">
            Back to home
          </Link>
          <Link href="/tours" className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 font-semibold">
            Browse tours
          </Link>
        </div>
      </div>
    </main>
  );
}
