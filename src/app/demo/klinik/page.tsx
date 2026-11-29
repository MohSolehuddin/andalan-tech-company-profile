import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import KlinikHero from "@/components/demo/klinik/KlinikHero";
import KlinikServices from "@/components/demo/klinik/KlinikServices";
import KlinikDoctors from "@/components/demo/klinik/KlinikDoctors";
import KlinikContact from "@/components/demo/klinik/KlinikContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "klinik",
  title: "Klinik Sehat Bersama — Demo Klinik | Andalan Tech",
  description: "Contoh website Klinik & Kesehatan oleh Andalan Tech: Website klinik dengan daftar layanan, profil dokter, jadwal praktik, dan form buat janji temu.",
});

export default function KlinikDemoPage() {
  return (
    <main className="bg-white">
      <KlinikHero />
      <KlinikServices />
      <KlinikDoctors />
      <KlinikContact />
    </main>
  );
}
