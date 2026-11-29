import type { PackageInfo } from "./pricing";
import type { ProcessStep } from "./process";
import { canonicalUrl, DEFAULT_OG_IMAGE, getSiteUrl, SITE_NAME } from "./seo";

export type JsonLdObject = Record<string, unknown>;

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Serialisasi JSON-LD yang aman disisipkan ke tag <script type="application/ld+json">.
 * Meng-escape karakter '<' untuk mencegah script tag breakout (XSS).
 */
export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationJsonLd(rawDomain?: string): JsonLdObject {
  const siteUrl = getSiteUrl(rawDomain);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: siteUrl,
    logo: `${siteUrl}/logotext.png`,
    image: `${siteUrl}${DEFAULT_OG_IMAGE}`,
    email: "hello@andalan.tech",
    telephone: "+62-877-4596-8545",
    priceRange: "Rp 1.500.000 - Rp 10.000.000+",
    description:
      "Jasa pembuatan website modern, cepat, dan SEO-friendly untuk UMKM dan bisnis di Situbondo dan seluruh Indonesia.",
    areaServed: [
      { "@type": "City", name: "Situbondo" },
      { "@type": "AdministrativeArea", name: "Jawa Timur" },
      { "@type": "Country", name: "Indonesia" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Situbondo",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+62-877-4596-8545",
      email: "hello@andalan.tech",
      availableLanguage: ["Indonesian"],
    },
  };
}

export function buildWebsiteJsonLd(rawDomain?: string): JsonLdObject {
  const siteUrl = getSiteUrl(rawDomain);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE_NAME,
    url: siteUrl,
    inLanguage: "id-ID",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  rawDomain?: string
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path, rawDomain),
    })),
  };
}

export function buildFaqJsonLd(items: FaqItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildOfferCatalogJsonLd(
  tiers: PackageInfo[],
  rawDomain?: string
): JsonLdObject {
  const siteUrl = getSiteUrl(rawDomain);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Jasa Pembuatan Website UMKM & Bisnis",
    serviceType: "Web Development & SEO",
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: "ID",
    url: canonicalUrl("/paket", rawDomain),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Paket Pembuatan Website Andalan Tech",
      itemListElement: tiers.map((tier) => ({
        "@type": "Offer",
        name: `Paket ${tier.name}`,
        description: tier.scope,
        priceCurrency: "IDR",
        price: tier.firstPrice,
        url: canonicalUrl("/paket", rawDomain),
        itemOffered: {
          "@type": "Service",
          name: `Website Paket ${tier.name}`,
          description: tier.features.join("; "),
        },
      })),
    },
  };
}

export function buildHowToJsonLd(
  steps: ProcessStep[],
  rawDomain?: string
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Alur Kerja 14 Hari Pembuatan Website Andalan Tech",
    description:
      "Tahapan pengerjaan website bisnis 14 hari kerja dari brief hingga peluncuran di domain resmi.",
    totalTime: "P14D",
    url: canonicalUrl("/proses", rawDomain),
    step: steps.map((step) => ({
      "@type": "HowToStep",
      position: step.step,
      name: `${step.name} (${step.dayRange})`,
      text: `${step.targetOutput} ${step.ourTasks.join(" ")}`.trim(),
    })),
  };
}

export function buildCollectionPageJsonLd(
  input: {
    path: string;
    name: string;
    description: string;
    numberOfItems: number;
  },
  rawDomain?: string
): JsonLdObject {
  const siteUrl = getSiteUrl(rawDomain);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.path, rawDomain),
    inLanguage: "id-ID",
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.numberOfItems,
    },
  };
}
