import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Andalan Tech — Jasa Pembuatan Website Cepat & SEO",
    short_name: "Andalan Tech",
    description:
      "Jasa pembuatan website cepat, stabil, dan SEO-friendly untuk UMKM dan bisnis di Indonesia.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0A1C4D",
    lang: "id",
    icons: [
      {
        src: "/logotext.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
