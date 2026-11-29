import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import HomeServiceHero from "@/components/demo/home-service/HomeServiceHero";
import HomeServiceServices from "@/components/demo/home-service/HomeServiceServices";
import HomeServicePackages from "@/components/demo/home-service/HomeServicePackages";
import HomeServiceWhy from "@/components/demo/home-service/HomeServiceWhy";
import HomeServiceBooking from "@/components/demo/home-service/HomeServiceBooking";

export const metadata: Metadata = buildDemoMetadata({
  slug: "home-service",
  title: "ServisPro AC & Home Cleaning — Demo Servis AC & Home Cleaning | Andalan Tech",
  description: "Contoh website Servis AC & Home Cleaning oleh Andalan Tech: Website jasa servis AC dan home cleaning dengan daftar layanan, paket harga transparan, dan booking jadwal teknisi langsung via WhatsApp.",
});

export default function HomeServiceDemoPage() {
  return (
    <main className="bg-white">
      <HomeServiceHero />
      <HomeServiceServices />
      <HomeServicePackages />
      <HomeServiceWhy />
      <HomeServiceBooking />
    </main>
  );
}
