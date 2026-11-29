import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import SpaHero from "@/components/demo/spa/SpaHero";
import SpaServices from "@/components/demo/spa/SpaServices";
import SpaPackages from "@/components/demo/spa/SpaPackages";
import SpaBooking from "@/components/demo/spa/SpaBooking";
import SpaContact from "@/components/demo/spa/SpaContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "spa",
  title: "Ayu Spa & Reflexology — Demo Spa & Massage | Andalan Tech",
  description: "Contoh website Spa & Massage oleh Andalan Tech: Website spa & massage dengan menu layanan body massage, refleksi, lulur, facial, paket durasi berharga transparan, dan booking instan via WhatsApp.",
});

export default function SpaDemoPage() {
  return (
    <main className="bg-white">
      <SpaHero />
      <SpaServices />
      <SpaPackages />
      <SpaBooking />
      <SpaContact />
    </main>
  );
}
