import type { Metadata, Viewport } from "next";
import { Dancing_Script, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
// Logo tagline only ("Safe Journey, Happy Memories").
const dancing = Dancing_Script({ subsets: ["latin"], weight: "600", variable: "--font-dancing", display: "swap" });

const description =
  "GK Tours & Travels — cab and travel services from Coimbatore and Mettupalayam: local hourly cabs, outstation trips by day or km, airport transfers, corporate travel and 1 to 9-day South India tour packages.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GK Tours & Travels | Cab & Travel Services in Coimbatore & Mettupalayam",
    template: "%s | GK Tours & Travels",
  },
  description,
  applicationName: "GK Tours & Travels",
  keywords: [
    "GK Tours and Travels",
    "Coimbatore cab service",
    "Coimbatore taxi",
    "outstation cab Coimbatore",
    "Coimbatore airport taxi",
    "South India tour packages",
    "Coimbatore to Ooty cab",
    "Coimbatore to Munnar tour",
    "Navagraha temple tour",
    "tempo traveller Coimbatore",
    "Mettupalayam cab service",
    "Mettupalayam taxi",
    "Mettupalayam to Ooty cab",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "GK Tours & Travels",
    title: "GK Tours & Travels | Cab & Travel Services in Coimbatore & Mettupalayam",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: "GK Tours & Travels", description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  category: "travel",
};

export const viewport: Viewport = {
  themeColor: "#0e1834",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${fraunces.variable} ${dancing.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
