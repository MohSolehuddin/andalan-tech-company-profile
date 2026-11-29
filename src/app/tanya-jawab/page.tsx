import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Info,
  Lightbulb,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { waLink } from "@/lib/demo/wa";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/jsonld";
import { OBJECTIONS } from "@/lib/objections";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tanya Jawab & Keberatan Nyata",
  description:
    "Jawaban jujur atas 8 keraguan dan pertanyaan nyata calon klien seputar pembuatan website: perbandingan dengan Instagram, pengelolaan tanpa staf IT, biaya perpanjangan, hingga batasan proyek.",
  path: "/tanya-jawab",
  ogDescription:
    "Transparansi tanya jawab tanpa testimoni buatan: menjawab keraguan nyata pemilik bisnis sebelum memutuskan membuat website.",
});

const tanyaJawabSchemas = [
  buildFaqJsonLd(
    OBJECTIONS.map((item) => ({
      question: item.question,
      answer: item.answer,
    }))
  ),
  buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Tanya Jawab", path: "/tanya-jawab" },
  ]),
];

export default function TanyaJawabPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={tanyaJawabSchemas} />
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xs">
        <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/paket"
              className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              Pilihan Paket
            </Link>
            <Link
              href="/catatan-produksi"
              className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              Catatan Produksi
            </Link>
            <Link
              href="/proses"
              className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              Alur 14 Hari
            </Link>
            <a
              href={waLink("Halo, saya ingin bertanya hal lain yang belum tercantum di tanya-jawab")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-primary px-4 py-16 text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            Bukti Sosial Berupa Keberatan Nyata
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Tanya Jawab & Keberatan yang Sebenarnya
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-primary-foreground/80">
            Kami tidak menampilkan testimoni bintang lima karangan. Halaman ini membedah 8 pertanyaan dan keraguan yang paling sering membuat calon klien ragu, termasuk situasi saat kami secara jujur menolak menjual.
          </p>
        </div>
      </section>

      {/* Philosophy Context Banner */}
      <section className="container mx-auto max-w-4xl px-4 pt-10">
        <div className="flex items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4 text-xs sm:text-sm text-foreground">
          <Info className="h-5 w-5 shrink-0 text-[#A8530F] mt-0.5" />
          <div className="leading-relaxed">
            <strong className="font-semibold text-foreground">Kenapa formatnya keberatan?</strong> Kebanyakan website agensi dipenuhi ulasan pujian yang sulit diverifikasi kebenarannya. Kami lebih memilih menjawab langsung kekhawatiran operasional, anggaran, dan risiko yang sedang Anda pertimbangkan saat ini.
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="container mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-4">
          {OBJECTIONS.map((item, index) => {
            const isRefusal = item.isHonestRefusal;

            return (
              <details
                key={item.id}
                open={index === 0}
                className={`group rounded-xl border p-6 shadow-xs transition-colors open:ring-1 ${
                  isRefusal
                    ? "border-amber-300 bg-amber-50/50 hover:border-amber-400 open:ring-amber-400"
                    : "border-border bg-card hover:border-primary/40 open:ring-primary/30"
                }`}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                        isRefusal
                          ? "bg-[#A8530F] text-white"
                          : "bg-primary text-primary-foreground"
                      }`}>
                      {isRefusal ? "!" : `0${index + 1}`}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {item.category}
                        </span>
                        {isRefusal && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-200 px-2 py-0.5 text-xs font-bold text-amber-900">
                            <ShieldAlert className="h-3 w-3" />
                            Jawaban Menolak Menjual
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1 text-base font-bold text-foreground sm:text-lg">
                        {item.question}
                      </h2>
                      <p className="mt-1 text-xs text-muted-foreground italic group-open:hidden">
                        Keraguan: &ldquo;{item.coreObjection}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 mt-1">
                    <ChevronDown className="h-5 w-5" />
                  </div>
                </summary>

                {/* Expanded Answer */}
                <div className="mt-6 border-t border-border pt-6">
                  {/* The underlying unspoken worry */}
                  <div className="rounded-lg border border-border bg-muted/40 p-3.5 text-xs sm:text-sm text-foreground">
                    <span className="font-semibold text-muted-foreground">
                      Kekhawatiran di balik pertanyaan ini:
                    </span>
                    <p className="mt-1 font-medium text-foreground">
                      &ldquo;{item.coreObjection}&rdquo;
                    </p>
                  </div>

                  {/* Honest Answer Text */}
                  <div className="mt-4 whitespace-pre-line text-xs sm:text-sm leading-relaxed text-foreground">
                    {item.answer}
                  </div>

                  {/* Concrete Action Tip */}
                  {item.actionTip && (
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-accent/30 bg-accent/10 p-3 text-xs sm:text-sm text-foreground">
                      <Lightbulb className="h-4 w-4 shrink-0 text-[#A8530F] mt-0.5" />
                      <div className="leading-relaxed">
                        <strong className="font-semibold text-foreground">Saran Praktis: </strong>
                        <span>{item.actionTip}</span>
                      </div>
                    </div>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* Still Have Unanswered Questions */}
      <section className="border-t border-border bg-muted/30 px-4 py-16">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HelpCircle className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Punya Pertanyaan Lain yang Belum Terjawab di Sini?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
            Tanyakan langsung apa saja seputar kondisi bisnis, kesiapan materi, atau estimasi anggaran Anda tanpa beban untuk langsung membeli.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={waLink("Halo, saya ingin menanyakan hal spesifik mengenai usaha saya")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <MessageCircle className="h-4 w-4" />
              Tanya Bebas via WhatsApp
            </a>
            <Link
              href="/paket"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Periksa Daftar Harga Paket <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
