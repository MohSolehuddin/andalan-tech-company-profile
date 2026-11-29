import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/JsonLd";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/jsonld";
import { DEFAULT_OG_IMAGE, getSiteUrl, SITE_NAME } from "@/lib/seo";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jasa Pembuatan Website Cepat & SEO — Andalan Tech",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Andalan Tech menyediakan jasa pembuatan website modern yang cepat dan SEO-friendly untuk UMKM & bisnis di Situbondo dan seluruh Indonesia. Server, hosting, SSL, dan monitoring kami urus penuh.",
  keywords: [
    "jasa pembuatan website",
    "jasa pembuatan website UMKM",
    "jasa pembuatan website Situbondo",
    "web development Indonesia",
    "jasa SEO",
    "website company profile",
    "website katalog WhatsApp",
    "landing page cepat",
  ],
  authors: [{ name: SITE_NAME, url: siteUrl }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: SITE_NAME,
    title: "Jasa Pembuatan Website Cepat & SEO — Andalan Tech",
    description:
      "Website modern, cepat, dan SEO-friendly untuk UMKM & bisnis. 62+ contoh website siap coba, harga transparan, server & SSL kami urus penuh.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Andalan Tech — Jasa Pembuatan Website Cepat & SEO untuk UMKM dan Bisnis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Pembuatan Website Cepat & SEO — Andalan Tech",
    description:
      "Website modern, cepat, dan SEO-friendly untuk UMKM & bisnis. 62+ contoh website siap coba & harga transparan.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1C4D",
};

const rootSchemas = [
  buildOrganizationJsonLd(siteUrl),
  buildWebsiteJsonLd(siteUrl),
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <JsonLd data={rootSchemas} />
        {children}
      </body>
    </html>
  );
}
