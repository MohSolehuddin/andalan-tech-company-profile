import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import OptikHero from "@/components/demo/optik/OptikHero";
import OptikServices from "@/components/demo/optik/OptikServices";
import OptikCatalog from "@/components/demo/optik/OptikCatalog";
import OptikPromo from "@/components/demo/optik/OptikPromo";
import OptikContact from "@/components/demo/optik/OptikContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "optik",
  title: "Optik Melihat Jernih — Demo Optik & Kacamata | Andalan Tech",
  description: "Contoh website Optik & Kacamata oleh Andalan Tech: Website optik dengan layanan cek mata, katalog frame dan lensa, promo, serta reservasi atau order langsung via WhatsApp.",
});

export default function OptikDemoPage() {
  return (
    <main className="bg-white">
      <OptikHero />
      <OptikServices />
      <OptikCatalog />
      <OptikPromo />
      <OptikContact />
    </main>
  );
}
