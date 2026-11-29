import type { Metadata } from "next";
import Benefits from "@/components/Benefits";
import Contact from "@/components/Contact";
import CopyToggle from "@/components/CopyToggle";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import NotWorkingOn from "@/components/NotWorkingOn";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import BriefChips from "@/components/demo-hub/BriefChips";
import { buildOfferCatalogJsonLd } from "@/lib/jsonld";
import { PACKAGE_TIERS } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Jasa Pembuatan Website Cepat & SEO — Andalan Tech",
  absoluteTitle: true,
  description:
    "Andalan Tech menyediakan jasa pembuatan website cepat, stabil, dan SEO-friendly untuk UMKM & bisnis di Situbondo dan seluruh Indonesia. Cek 62+ demo langsung & harga transparan.",
  path: "/",
});

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={buildOfferCatalogJsonLd(PACKAGE_TIERS)} />
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Portfolio />
        <NotWorkingOn />
        <Pricing />
        <CopyToggle />
        <BriefChips />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
