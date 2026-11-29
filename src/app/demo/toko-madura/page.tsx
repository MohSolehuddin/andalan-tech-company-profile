import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import TokoMaduraHero from "@/components/demo/toko-madura/TokoMaduraHero";
import TokoMaduraFeatures from "@/components/demo/toko-madura/TokoMaduraFeatures";
import TokoMaduraCatalog from "@/components/demo/toko-madura/TokoMaduraCatalog";
import TokoMaduraGrosir from "@/components/demo/toko-madura/TokoMaduraGrosir";
import TokoMaduraContact from "@/components/demo/toko-madura/TokoMaduraContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "toko-madura",
  title: "Toko Madura Barokah — Demo Toko Madura (Sembako & Kebutuhan Pokok) | Andalan Tech",
  description: "Contoh website Toko Madura (Sembako & Kebutuhan Pokok) oleh Andalan Tech: Penyedia sembako dan kebutuhan pokok harian harga grosir & eceran buka 24 jam. Pesan cepat lewat WhatsApp dan siap diantar langsung ke rumah.",
});

export default function TokoMaduraDemoPage() {
  return (
    <main className="bg-white">
      <TokoMaduraHero />
      <TokoMaduraFeatures />
      <TokoMaduraCatalog />
      <TokoMaduraGrosir />
      <TokoMaduraContact />
    </main>
  );
}
