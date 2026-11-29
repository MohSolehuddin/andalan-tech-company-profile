import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import KelontongHero from "@/components/demo/kelontong/KelontongHero";
import KelontongProduk from "@/components/demo/kelontong/KelontongProduk";
import KelontongPaket from "@/components/demo/kelontong/KelontongPaket";
import KelontongAntar from "@/components/demo/kelontong/KelontongAntar";
import KelontongContact from "@/components/demo/kelontong/KelontongContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "kelontong",
  title: "Kelontong Sembako Murah — Demo Toko Sembako | Andalan Tech",
  description: "Contoh website Toko Kelontong / Sembako oleh Andalan Tech: Toko kelontong dengan daftar sembako harian, paket belanja hemat, dan pesan antar yang diproses lewat WhatsApp.",
});

export default function KelontongDemoPage() {
  return (
    <main className="bg-white">
      <KelontongHero />
      <KelontongProduk />
      <KelontongPaket />
      <KelontongAntar />
      <KelontongContact />
    </main>
  );
}
