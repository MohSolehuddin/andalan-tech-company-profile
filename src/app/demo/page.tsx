import { Suspense } from "react";
import type { Metadata } from "next";
import { demoItems } from "@/lib/demo/demos";
import { DEMO_CATEGORIES } from "@/lib/demo/types";
import { DemoHubList } from "@/components/demo-hub/DemoHubList";
import { DemoMatcher } from "@/components/demo-hub/DemoMatcher";
import { LiveDemoBand } from "@/components/demo-hub/LiveDemoBand";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildCollectionPageJsonLd,
} from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Katalog 62+ Demo Website UMKM Siap Pakai",
  description:
    "Jelajahi 62+ contoh website fungsional Andalan Tech untuk warung, kafe, klinik, bengkel, pesantren, toko online, dan 12 demo proyek interaktif. Bisa dicoba langsung dari HP.",
  path: "/demo",
  keywords: [
    "contoh website UMKM",
    "demo website usaha",
    "contoh website warung",
    "contoh website klinik",
    "contoh website toko online",
  ],
  index: true,
  follow: true,
});

const demoHubSchemas = [
  buildCollectionPageJsonLd({
    path: "/demo",
    name: "Katalog 62+ Demo Website UMKM Siap Pakai — Andalan Tech",
    description:
      "Kumpulan contoh website fungsional siap pakai untuk berbagai jenis UMKM dan bisnis di Indonesia.",
    numberOfItems: demoItems.length,
  }),
  buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Demo Website", path: "/demo" },
  ]),
];

export default function DemoIndexPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <JsonLd data={demoHubSchemas} />
      <section className="bg-neutral-950 px-4 py-16 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-neutral-300">
            Demo Website
          </div>
          <h1 className="mt-6 text-4xl font-bold md:text-5xl">
            Contoh Website Siap Pakai
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Setiap demo di bawah adalah website fungsional yang bisa langsung
            dibuka. Bingung mulai dari mana? Gunakan pencocok cepat di bawah
            atau jelajahi langsung katalog lengkap.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-16">
        {/* Demo hidup (12 vertikal dari Andalan Go Kit) — hilang kalau NEXT_PUBLIC_DEMO_BASE kosong */}
        <LiveDemoBand />

        {/* Ide #1: DemoMatcher di atas grid */}
        <Suspense
          fallback={
            <div className="mb-14 rounded-2xl border border-neutral-200 bg-white p-8 text-sm text-neutral-500">
              Memuat pencocok demo...
            </div>
          }>
          <DemoMatcher items={demoItems} />
        </Suspense>

        {/* Grid Katalog Demo tetap di bawah */}
        <div id="katalog-semua-demo">
          <DemoHubList categories={DEMO_CATEGORIES} items={demoItems} />
        </div>
      </section>
    </div>
  );
}
