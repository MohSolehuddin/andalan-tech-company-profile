import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import ElektronikHero from "@/components/demo/elektronik/ElektronikHero";
import ElektronikCatalog from "@/components/demo/elektronik/ElektronikCatalog";
import ElektronikFeatures from "@/components/demo/elektronik/ElektronikFeatures";
import ElektronikContact from "@/components/demo/elektronik/ElektronikContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "elektronik",
  title: "Elektronik Jaya Abadi — Demo Toko Elektronik | Andalan Tech",
  description: "Contoh website Toko Elektronik oleh Andalan Tech: Toko elektronik terpercaya untuk TV, kulkas, AC, dan mesin cuci resmi bergaransi pabrik dengan layanan order langsung via WhatsApp.",
});

export default function ElektronikDemoPage() {
  return (
    <main className="bg-white">
      <ElektronikHero />
      <ElektronikCatalog />
      <ElektronikFeatures />
      <ElektronikContact />
    </main>
  );
}
