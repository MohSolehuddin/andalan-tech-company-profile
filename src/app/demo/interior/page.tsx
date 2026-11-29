import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import InteriorHero from "@/components/demo/interior/InteriorHero";
import InteriorServices from "@/components/demo/interior/InteriorServices";
import InteriorPortfolio from "@/components/demo/interior/InteriorPortfolio";
import InteriorPackages from "@/components/demo/interior/InteriorPackages";
import InteriorConsult from "@/components/demo/interior/InteriorConsult";

export const metadata: Metadata = buildDemoMetadata({
  slug: "interior",
  title: "Ruang Interior Studio — Demo Desain Interior | Andalan Tech",
  description: "Contoh website Desain Interior oleh Andalan Tech: Website studio desain interior dengan layanan desain hunian dan ruang usaha, portofolio konsep 3D, paket desain transparan, serta konsultasi gratis via WhatsApp.",
});

export default function InteriorDemoPage() {
  return (
    <main className="bg-white">
      <InteriorHero />
      <InteriorServices />
      <InteriorPortfolio />
      <InteriorPackages />
      <InteriorConsult />
    </main>
  );
}
