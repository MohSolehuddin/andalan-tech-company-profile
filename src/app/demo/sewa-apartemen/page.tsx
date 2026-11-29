import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import ApartemenHero from "@/components/demo/sewa-apartemen/ApartemenHero";
import ApartemenListings from "@/components/demo/sewa-apartemen/ApartemenListings";
import ApartemenFacilities from "@/components/demo/sewa-apartemen/ApartemenFacilities";
import ApartemenTouringBooking from "@/components/demo/sewa-apartemen/ApartemenTouringBooking";

export const metadata: Metadata = buildDemoMetadata({
  slug: "sewa-apartemen",
  title: "Huni Apartemen & Kost — Demo Sewa Apartemen & Kost | Andalan Tech",
  description: "Contoh website Sewa Apartemen & Kost oleh Andalan Tech: Katalog sewa apartemen studio/2BR dan kost eksklusif full furnished dengan fasilitas lengkap, jadwal survey lokasi, dan booking cepat via WhatsApp.",
});

export default function SewaApartemenPage() {
  return (
    <main className="bg-white">
      <ApartemenHero />
      <ApartemenListings />
      <ApartemenFacilities />
      <ApartemenTouringBooking />
    </main>
  );
}
