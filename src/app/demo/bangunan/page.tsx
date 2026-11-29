import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import BangunanHero from "@/components/demo/bangunan/BangunanHero";
import BangunanCatalog from "@/components/demo/bangunan/BangunanCatalog";
import BangunanDelivery from "@/components/demo/bangunan/BangunanDelivery";
import BangunanTrust from "@/components/demo/bangunan/BangunanTrust";
import BangunanContact from "@/components/demo/bangunan/BangunanContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "bangunan",
  title: "Toko Bangunan Kokoh — Demo Toko Bangunan & Material | Andalan Tech",
  description: "Contoh website Toko Bangunan & Material oleh Andalan Tech: Toko material bangunan dengan katalog semen, besi, cat, dan keramik lengkap. Pesan lewat WhatsApp dan material diantar sampai lokasi proyek.",
});

export default function BangunanDemoPage() {
  return (
    <main className="bg-white">
      <BangunanHero />
      <BangunanCatalog />
      <BangunanDelivery />
      <BangunanTrust />
      <BangunanContact />
    </main>
  );
}
