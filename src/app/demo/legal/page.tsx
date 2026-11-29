import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import LegalHero from "@/components/demo/legal/LegalHero";
import LegalServices from "@/components/demo/legal/LegalServices";
import LegalProcess from "@/components/demo/legal/LegalProcess";
import LegalTeam from "@/components/demo/legal/LegalTeam";
import LegalContact from "@/components/demo/legal/LegalContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "legal",
  title: "Pratama & Co — Demo Kantor Hukum & Notaris | Andalan Tech",
  description: "Contoh website Kantor Hukum & Notaris oleh Andalan Tech: Website kantor hukum dan notaris dengan layanan pendirian PT/CV, perizinan OSS, akta notaris, drafting kontrak, dan konsultasi hukum bisnis via WhatsApp.",
});

export default function LegalDemoPage() {
  return (
    <main className="bg-white">
      <LegalHero />
      <LegalServices />
      <LegalProcess />
      <LegalTeam />
      <LegalContact />
    </main>
  );
}
