import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import AsuransiHero from "@/components/demo/asuransi/AsuransiHero";
import AsuransiProducts from "@/components/demo/asuransi/AsuransiProducts";
import AsuransiWhy from "@/components/demo/asuransi/AsuransiWhy";
import AsuransiSteps from "@/components/demo/asuransi/AsuransiSteps";
import AsuransiContact from "@/components/demo/asuransi/AsuransiContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "asuransi",
  title: "Amanah Proteksi — Demo Asuransi & Perlindungan | Andalan Tech",
  description: "Contoh website Asuransi & Perlindungan oleh Andalan Tech: Website agen asuransi dengan produk kesehatan, jiwa, pendidikan anak, dan kendaraan, ilustrasi premi transparan, alur klaim yang dibantu, dan konsultasi gratis via WhatsApp.",
});

export default function AsuransiDemoPage() {
  return (
    <main className="bg-white">
      <AsuransiHero />
      <AsuransiProducts />
      <AsuransiWhy />
      <AsuransiSteps />
      <AsuransiContact />
    </main>
  );
}
