import type { Metadata } from "next";

export const SITE_NAME = "Andalan Tech";
export const DEFAULT_SITE_URL = "https://andalan.tech";
export const DEFAULT_OG_IMAGE = "/og-andalan-tech.png";

export type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  index?: boolean;
  follow?: boolean;
  /** Gunakan title mentah tanpa template "%s | Andalan Tech" (mis. untuk Beranda). */
  absoluteTitle?: boolean;
};

export type DemoSeoInput = {
  slug: string;
  title: string;
  description: string;
  /** Default true → /demo/preview/<slug>.webp; false → DEFAULT_OG_IMAGE. */
  hasPreviewImage?: boolean;
};

/**
 * Mengembalikan base URL situs tanpa trailing slash.
 * Memakai fallback bila env kosong atau tidak berformat URL http(s) yang valid.
 */
export function getSiteUrl(raw?: string): string {
  const candidate = (raw ?? process.env.APP_DOMAIN ?? "").trim();
  if (!candidate) {
    return DEFAULT_SITE_URL;
  }
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return DEFAULT_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

/** Normalisasi path rute supaya selalu diawali "/" dan tanpa trailing slash ganda. */
export function normalizePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") {
    return "/";
  }
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, "") || "/";
}

/** Membentuk URL kanonik absolut dari path relatif. */
export function canonicalUrl(path: string, rawDomain?: string): string {
  const base = getSiteUrl(rawDomain);
  const normalized = normalizePath(path);
  return normalized === "/" ? `${base}/` : `${base}${normalized}`;
}

/** Menghapus akhiran brand agar tidak menjadi ganda saat digabung template layout. */
export function stripBrandSuffix(title: string): string {
  return title
    .trim()
    .replace(/\s*(?:\||—|–|-)\s*Andalan Tech$/i, "")
    .trim();
}

/**
 * Membangun objek Metadata Next.js lengkap & konsisten (canonical, OG, Twitter, robots).
 */
export function buildPageMetadata(input: PageSeoInput): Metadata {
  const cleanTitle = stripBrandSuffix(input.title);
  const path = normalizePath(input.path);
  const fullSocialTitle = input.ogTitle
    ? input.ogTitle.trim()
    : input.absoluteTitle
      ? input.title.trim()
      : `${cleanTitle} | ${SITE_NAME}`;
  const socialDesc = (input.ogDescription ?? input.description).trim();
  const imageUrl = input.ogImage ?? DEFAULT_OG_IMAGE;
  const imageAlt = input.ogImageAlt ?? `${cleanTitle} — ${SITE_NAME}`;
  const index = input.index ?? true;
  const follow = input.follow ?? true;

  return {
    title: input.absoluteTitle ? { absolute: input.title.trim() } : cleanTitle,
    description: input.description.trim(),
    ...(input.keywords && input.keywords.length > 0
      ? { keywords: input.keywords }
      : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: SITE_NAME,
      url: path,
      title: fullSocialTitle,
      description: socialDesc,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description: socialDesc,
      images: [imageUrl],
    },
    robots: {
      index,
      follow,
      googleBot: {
        index,
        follow,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/**
 * Metadata standar untuk halaman demo template (/demo/<slug>):
 * - noindex, follow (agar template fiktif tidak mengotori indeks, tapi tautan balik tetap mengalir)
 * - OG & Twitter memakai pratinjau screenshot asli demo agar cantik saat dibagikan ke WhatsApp.
 */
export function buildDemoMetadata(input: DemoSeoInput): Metadata {
  const cleanSlug = input.slug.trim().replace(/^\/+|\/+$/g, "");
  const cleanTitle = stripBrandSuffix(input.title);
  const usePreview = input.hasPreviewImage ?? true;
  const imageUrl = usePreview
    ? `/demo/preview/${cleanSlug}.webp`
    : DEFAULT_OG_IMAGE;

  return buildPageMetadata({
    title: cleanTitle,
    description: input.description,
    path: `/demo/${cleanSlug}`,
    ogImage: imageUrl,
    ogImageAlt: `Pratinjau ${cleanTitle}`,
    index: false,
    follow: true,
  });
}
