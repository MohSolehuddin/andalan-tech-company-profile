import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import RentalHero from "@/components/demo/rental-mobil/RentalHero";
import RentalFleet from "@/components/demo/rental-mobil/RentalFleet";
import RentalServices from "@/components/demo/rental-mobil/RentalServices";
import RentalTerms from "@/components/demo/rental-mobil/RentalTerms";
import RentalBooking from "@/components/demo/rental-mobil/RentalBooking";

export const metadata: Metadata = buildDemoMetadata({
  slug: "rental-mobil",
  title: "Sewa Mobil Andalan — Demo Rental Mobil | Andalan Tech",
  description: "Contoh website Rental / Sewa Mobil oleh Andalan Tech: Website rental mobil dengan katalog armada lengkap, harga sewa harian transparan, pilihan lepas kunci atau dengan driver, serta syarat sewa yang jelas.",
});

export default function RentalMobilDemoPage() {
  return (
    <main className="bg-white">
      <RentalHero />
      <RentalFleet />
      <RentalServices />
      <RentalTerms />
      <RentalBooking />
    </main>
  );
}
