import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatIDR, tierById } from "@/lib/pricing";
import { QrShare } from "@/components/demo/QrShare";
import { SaveDataToggle } from "@/components/demo-hub/SaveDataToggle";
import { WhyToggle } from "@/components/demo-hub/WhyToggle";
import { DemoSandboxProvider } from "@/components/demo/DemoSandboxProvider";
import {
  DemoAgencyBand,
  DemoModeBanner,
} from "@/components/demo/DemoModeBanner";

export const metadata: Metadata = {
  title: {
    default: "Demo Website",
    template: "%s | Andalan Tech",
  },
  // Demos are templates — keep them out of search results while keeping links crawlable.
  robots: { index: false, follow: true },
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const starterTier = tierById("starter");
  const firstPrice = starterTier ? formatIDR(starterTier.firstPrice) : "Rp 1.500.000";
  const renewalPrice = starterTier ? formatIDR(starterTier.renewalPrice) : "Rp 500.000";

  return (
    <DemoSandboxProvider>
      <div className="min-h-screen bg-white">
        {/* Sticky demo bar: jump back to the demo hub or the main site */}
        <div className="sticky top-0 z-50 flex items-center justify-between gap-3 border-b border-white/10 bg-neutral-950 px-4 py-2.5 text-xs text-neutral-300">
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" />
            Semua Demo
          </Link>
          <QrShare />
          <span className="inline-flex items-center gap-1.5">
            <span className="hidden sm:inline">Demo dibuat oleh</span>
            <Link href="/" className="font-semibold text-white hover:underline">
              Andalan Tech
            </Link>
          </span>
        </div>
        {/* #6 Mode coba sebagai pelanggan, default mati */}
        <DemoModeBanner />
        <SaveDataToggle />
        {/* #3 Bedah halaman: titik anotasi keputusan desain, default mati */}
        <WhyToggle />
        {children}
        <DemoAgencyBand
          firstPrice={firstPrice}
          renewalPrice={renewalPrice}
        />
      </div>
    </DemoSandboxProvider>
  );
}
