import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import TravelHero from "@/components/demo/travel/TravelHero";
import TravelPackages from "@/components/demo/travel/TravelPackages";
import TravelFeatures from "@/components/demo/travel/TravelFeatures";
import TravelItinerary from "@/components/demo/travel/TravelItinerary";
import TravelTestimonials from "@/components/demo/travel/TravelTestimonials";
import TravelContact from "@/components/demo/travel/TravelContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "travel",
  title: "Jelajah Andalan Travel — Demo Agen Travel & Wisata | Andalan Tech",
  description: "Contoh website Travel & Wisata oleh Andalan Tech: Website agen travel dengan katalog paket wisata, contoh itinerary harian, keunggulan layanan, testimoni wisatawan, dan booking langsung via WhatsApp.",
});

export default function TravelDemoPage() {
  return (
    <main className="bg-white">
      <TravelHero />
      <TravelPackages />
      <TravelFeatures />
      <TravelItinerary />
      <TravelTestimonials />
      <TravelContact />
    </main>
  );
}
