import type { Metadata } from "next";
import { buildDemoMetadata } from "@/lib/seo";
import DealerMobilHero from "@/components/demo/dealer-mobil/DealerMobilHero";
import DealerMobilStock from "@/components/demo/dealer-mobil/DealerMobilStock";
import DealerMobilKredit from "@/components/demo/dealer-mobil/DealerMobilKredit";
import DealerMobilTrade from "@/components/demo/dealer-mobil/DealerMobilTrade";
import DealerMobilTestDrive from "@/components/demo/dealer-mobil/DealerMobilTestDrive";

export const metadata: Metadata = buildDemoMetadata({
  slug: "dealer-mobil",
  title: "Auto Prima Dealer Mobil — Demo Dealer & Jual Beli Mobil | Andalan Tech",
  description: "Contoh website Dealer & Jual Beli Mobil oleh Andalan Tech: Website dealer mobil modern dengan katalog stok unit, simulasi kredit dan DP, layanan tukar tambah, serta penjadwalan test drive via WhatsApp.",
});

export default function DealerMobilDemoPage() {
  return (
    <main className="bg-white">
      <DealerMobilHero />
      <DealerMobilStock />
      <DealerMobilKredit />
      <DealerMobilTrade />
      <DealerMobilTestDrive />
    </main>
  );
}
