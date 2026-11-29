import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import LaundryHero from "@/components/demo/laundry/LaundryHero";
import LaundryServices from "@/components/demo/laundry/LaundryServices";
import LaundryPricing from "@/components/demo/laundry/LaundryPricing";
import LaundryOrder from "@/components/demo/laundry/LaundryOrder";
import LaundryContact from "@/components/demo/laundry/LaundryContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "laundry",
  title: "Kilat Bersih Laundry — Demo Laundry & Kebersihan | Andalan Tech",
  description: "Contoh website Laundry & Kebersihan oleh Andalan Tech: Website laundry kiloan & satuan dengan daftar layanan, harga transparan per kg/pcs, alur antar-jemput, dan order langsung via WhatsApp.",
});

export default function LaundryDemoPage() {
  return (
    <main className="bg-white">
      <LaundryHero />
      <LaundryServices />
      <LaundryPricing />
      <LaundryOrder />
      <LaundryContact />
    </main>
  );
}
