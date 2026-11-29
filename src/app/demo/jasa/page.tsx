import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import JasaHero from "@/components/demo/jasa/JasaHero";
import JasaServices from "@/components/demo/jasa/JasaServices";
import JasaPortfolio from "@/components/demo/jasa/JasaPortfolio";
import JasaTestimonials from "@/components/demo/jasa/JasaTestimonials";
import JasaContact from "@/components/demo/jasa/JasaContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "jasa",
  title: "Nara Kreatif — Demo Jasa & Personal Brand | Andalan Tech",
  description: "Contoh website Jasa & Personal Brand oleh Andalan Tech: Website personal brand untuk konsultan & kreator dengan daftar layanan, portofolio karya, testimoni klien, dan CTA konsultasi via WhatsApp.",
});

export default function JasaDemoPage() {
  return (
    <main className="bg-white">
      <JasaHero />
      <JasaServices />
      <JasaPortfolio />
      <JasaTestimonials />
      <JasaContact />
    </main>
  );
}
