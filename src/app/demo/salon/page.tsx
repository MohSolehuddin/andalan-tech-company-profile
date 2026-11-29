import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import SalonHero from "@/components/demo/salon/SalonHero";
import SalonServices from "@/components/demo/salon/SalonServices";
import SalonPriceList from "@/components/demo/salon/SalonPriceList";
import SalonTestimonials from "@/components/demo/salon/SalonTestimonials";
import SalonBooking from "@/components/demo/salon/SalonBooking";

export const metadata: Metadata = buildDemoMetadata({
  slug: "salon",
  title: "Glow & Glam Salon — Demo Salon & Kecantikan | Andalan Tech",
  description: "Contoh website Salon & Kecantikan oleh Andalan Tech: Website salon kecantikan modern dengan menu treatment lengkap, daftar harga transparan, ulasan pelanggan, dan booking janji temu via WhatsApp.",
});

export default function SalonDemoPage() {
  return (
    <main className="bg-white">
      <SalonHero />
      <SalonServices />
      <SalonPriceList />
      <SalonTestimonials />
      <SalonBooking />
    </main>
  );
}
