import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import SkincareHero from "@/components/demo/skincare/SkincareHero";
import SkincareTreatments from "@/components/demo/skincare/SkincareTreatments";
import SkincarePricing from "@/components/demo/skincare/SkincarePricing";
import SkincareConsultation from "@/components/demo/skincare/SkincareConsultation";
import SkincareBooking from "@/components/demo/skincare/SkincareBooking";

export const metadata: Metadata = buildDemoMetadata({
  slug: "skincare",
  title: "Glow Aesthetic Clinic — Demo Skincare & Klinik Estetika | Andalan Tech",
  description: "Contoh website Skincare & Klinik Estetika oleh Andalan Tech: Klinik estetika modern dengan treatment facial, chemical peeling, pico laser, dan konsultasi dokter spesialis untuk kulit sehat berseri.",
});

export default function SkincareDemoPage() {
  return (
    <main className="bg-white">
      <SkincareHero />
      <SkincareTreatments />
      <SkincarePricing />
      <SkincareConsultation />
      <SkincareBooking />
    </main>
  );
}
