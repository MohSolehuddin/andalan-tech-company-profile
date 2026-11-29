import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import HotelHero from "@/components/demo/hotel/HotelHero";
import HotelRooms from "@/components/demo/hotel/HotelRooms";
import HotelFacilities from "@/components/demo/hotel/HotelFacilities";
import HotelLocation from "@/components/demo/hotel/HotelLocation";

export const metadata: Metadata = buildDemoMetadata({
  slug: "hotel",
  title: "Hotel Nyaman Stay — Demo Hotel & Penginapan | Andalan Tech",
  description: "Contoh website Hotel & Penginapan oleh Andalan Tech: Website hotel dengan daftar tipe kamar lengkap harga per malam, fasilitas unggulan, lokasi strategis, dan pemesanan kamar langsung via WhatsApp.",
});

export default function HotelDemoPage() {
  return (
    <main className="bg-white">
      <HotelHero />
      <HotelRooms />
      <HotelFacilities />
      <HotelLocation />
    </main>
  );
}
