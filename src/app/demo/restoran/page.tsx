import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import RestoHero from "@/components/demo/restoran/RestoHero";
import RestoMenu from "@/components/demo/restoran/RestoMenu";
import RestoAbout from "@/components/demo/restoran/RestoAbout";
import RestoContact from "@/components/demo/restoran/RestoContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "restoran",
  title: "Rasa Nusantara — Demo Restoran | Andalan Tech",
  description: "Contoh website Restoran & Kuliner oleh Andalan Tech: Website restoran dengan menu digital, galeri, jam buka, dan tombol pesan langsung via WhatsApp.",
});

export default function RestoranDemoPage() {
  return (
    <main className="bg-white">
      <RestoHero />
      <RestoMenu />
      <RestoAbout />
      <RestoContact />
    </main>
  );
}
