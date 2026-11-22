import type { MetadataRoute } from "next";

const siteUrl = (process.env.APP_DOMAIN ?? "https://andalan.tech").replace(/\/+$/, "");

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/paket", changeFrequency: "monthly", priority: 0.9 },
  { path: "/demo", changeFrequency: "weekly", priority: 0.9 },
  { path: "/mulai/jualan-online", changeFrequency: "monthly", priority: 0.85 },
  { path: "/mulai/terima-booking", changeFrequency: "monthly", priority: 0.85 },
  { path: "/mulai/muncul-di-google", changeFrequency: "monthly", priority: 0.85 },
  { path: "/mulai/belum-tahu", changeFrequency: "monthly", priority: 0.8 },
  { path: "/proses", changeFrequency: "monthly", priority: 0.8 },
  { path: "/bukti", changeFrequency: "monthly", priority: 0.8 },
  { path: "/catatan-produksi", changeFrequency: "monthly", priority: 0.75 },
  { path: "/tanya-jawab", changeFrequency: "monthly", priority: 0.75 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route.path || "/"}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
