import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GK Tours & Travels",
    short_name: "GK Travels",
    description: "Cab & travel services in Coimbatore & Mettupalayam — local, outstation, airport and South India tours.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcfaf6",
    theme_color: "#0e1834",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
