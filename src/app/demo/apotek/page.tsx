import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import ApotekHero from "@/components/demo/apotek/ApotekHero";
import ApotekServices from "@/components/demo/apotek/ApotekServices";
import ApotekProducts from "@/components/demo/apotek/ApotekProducts";
import ApotekWhy from "@/components/demo/apotek/ApotekWhy";
import ApotekContact from "@/components/demo/apotek/ApotekContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "apotek",
  title: "Apotek Sehatra — Demo Apotek & Farmasi | Andalan Tech",
  description: "Contoh website Apotek & Farmasi oleh Andalan Tech: Website apotek dengan katalog obat & suplemen, layanan antar ojek, konsultasi apoteker, cek tensi/gula darah, dan pemesanan langsung via WhatsApp.",
});

export default function ApotekDemoPage() {
  return (
    <main className="bg-white">
      <ApotekHero />
      <ApotekServices />
      <ApotekProducts />
      <ApotekWhy />
      <ApotekContact />
    </main>
  );
}
