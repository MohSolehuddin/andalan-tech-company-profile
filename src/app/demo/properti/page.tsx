import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import PropertiHero from "@/components/demo/properti/PropertiHero";
import PropertiListings from "@/components/demo/properti/PropertiListings";
import PropertiFeatures from "@/components/demo/properti/PropertiFeatures";
import PropertiAgent from "@/components/demo/properti/PropertiAgent";

export const metadata: Metadata = buildDemoMetadata({
  slug: "properti",
  title: "Griya Andalan Properti — Demo Agen Properti | Andalan Tech",
  description: "Contoh website Properti & Real Estate oleh Andalan Tech: Website agen properti modern dengan katalog listing rumah, detail spesifikasi, keunggulan agen, dan konsultasi survei via WhatsApp.",
});

export default function PropertiDemoPage() {
  return (
    <main className="bg-white">
      <PropertiHero />
      <PropertiListings />
      <PropertiFeatures />
      <PropertiAgent />
    </main>
  );
}
