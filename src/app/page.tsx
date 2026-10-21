import Benefits from "@/components/Benefits";
import Contact from "@/components/Contact";
import CopyToggle from "@/components/CopyToggle";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import BriefChips from "@/components/demo-hub/BriefChips";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Pricing />
        <Portfolio />
        <CopyToggle />
        <BriefChips />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
