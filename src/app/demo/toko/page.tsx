import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import TokoHero from "@/components/demo/toko/TokoHero";
import TokoCatalog from "@/components/demo/toko/TokoCatalog";
import TokoTrust from "@/components/demo/toko/TokoTrust";
import TokoContact from "@/components/demo/toko/TokoContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "toko",
  title: "TokoKita — Demo Toko Online | Andalan Tech",
  description: "Contoh website Toko Online / UMKM oleh Andalan Tech: Toko online ringan dengan katalog produk, filter kategori, dan pemesanan langsung ke WhatsApp penjual.",
});

export default function TokoDemoPage() {
  return (
    <main className="bg-white">
      <TokoHero />
      <TokoCatalog />
      <TokoTrust />
      <TokoContact />
    </main>
  );
}
