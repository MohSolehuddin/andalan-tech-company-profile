import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import BengkelHero from "@/components/demo/bengkel/BengkelHero";
import BengkelServices from "@/components/demo/bengkel/BengkelServices";
import BengkelBooking from "@/components/demo/bengkel/BengkelBooking";
import BengkelTestimonials from "@/components/demo/bengkel/BengkelTestimonials";
import BengkelContact from "@/components/demo/bengkel/BengkelContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "bengkel",
  title: "AutoPrima Motor — Demo Bengkel & Otomotif | Andalan Tech",
  description: "Contoh website Bengkel & Otomotif oleh Andalan Tech: Website bengkel modern dengan estimasi biaya transparan, paket servis berkala, dan alur booking WhatsApp instan.",
});

export default function BengkelDemoPage() {
  return (
    <main className="bg-white">
      <BengkelHero />
      <BengkelServices />
      <BengkelBooking />
      <BengkelTestimonials />
      <BengkelContact />
    </main>
  );
}
