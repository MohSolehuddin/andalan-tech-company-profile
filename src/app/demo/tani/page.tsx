import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import TaniHero from "@/components/demo/tani/TaniHero";
import TaniProducts from "@/components/demo/tani/TaniProducts";
import TaniWhy from "@/components/demo/tani/TaniWhy";
import TaniServices from "@/components/demo/tani/TaniServices";
import TaniContact from "@/components/demo/tani/TaniContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "tani",
  title: "Tani Makmur Situbondo — Demo Toko Pertanian | Andalan Tech",
  description: "Contoh website Toko Tani & Sarana Pertanian oleh Andalan Tech: Website toko sarana produksi pertanian terlengkap di Situbondo dengan katalog pupuk, benih bersertifikat, pestisida, sewa alsintan, dan pemesanan WhatsApp.",
});

export default function TaniDemoPage() {
  return (
    <main className="bg-white">
      <TaniHero />
      <TaniProducts />
      <TaniWhy />
      <TaniServices />
      <TaniContact />
    </main>
  );
}
