import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import FashionHero from "@/components/demo/fashion/FashionHero";
import FashionKatalog from "@/components/demo/fashion/FashionKatalog";
import FashionKoleksi from "@/components/demo/fashion/FashionKoleksi";
import FashionOrder from "@/components/demo/fashion/FashionOrder";
import FashionContact from "@/components/demo/fashion/FashionContact";

export const metadata: Metadata = buildDemoMetadata({
  slug: "fashion",
  title: "Distro Style Nusantara — Demo Website Fashion | Andalan Tech",
  description: "Contoh website Fashion / Distro oleh Andalan Tech: Distro lokal dengan katalog baju, ukuran lengkap, koleksi baru, dan alur pemesanan langsung ke WhatsApp.",
});

export default function FashionDemoPage() {
  return (
    <main className="bg-white">
      <FashionHero />
      <FashionKatalog />
      <FashionKoleksi />
      <FashionOrder />
      <FashionContact />
    </main>
  );
}
