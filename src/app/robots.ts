import type { MetadataRoute } from "next";

const siteUrl = (process.env.APP_DOMAIN ?? "https://andalan.tech").replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
