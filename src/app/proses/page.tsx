import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Info,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { waLink } from "@/lib/demo/wa";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildHowToJsonLd } from "@/lib/jsonld";
import { PROCESS_TIMELINE } from "@/lib/process";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Alur Kerja 14 Hari Pembuatan Website",
  description:
    "Transparansi jadwal pengerjaan website 14 hari kerja: rincian pembagian tugas teknis Andalan Tech dan materi yang perlu disiapkan oleh pemilik bisnis.",
  path: "/proses",
  ogDescription:
    "Jadwal pasti dan pembagian tanggung jawab yang jelas sejak hari pertama hingga website meluncur di domain resmi Anda.",
});

const prosesSchemas = [
  buildHowToJsonLd(PROCESS_TIMELINE),
  buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Alur Kerja 14 Hari", path: "/proses" },
  ]),
];

export default function ProsesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={prosesSchemas} />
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
              href="/tanya-jawab"
              className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              Tanya Jawab
            </Link>
            <a
              href={waLink("Halo, saya ingin mendiskusikan alur kerja 14 hari website Andalan Tech")}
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
            Transparansi Tahapan Kerja
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Alur Kerja 14 Hari yang Dapat Dipantau
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-primary-foreground/80">
            Kekhawatiran terbesar pemilik bisnis saat menyewa web developer adalah &ldquo;ditinggal tanpa kabar setelah membayar DP&rdquo;. Kami memaparkan jadwal per hari, tanggung jawab kami, dan apa saja yang perlu Anda siapkan.
          </p>
        </div>
      </section>

      {/* Honesty Note */}
      <section className="container mx-auto max-w-4xl px-4 pt-10">
        <div className="flex items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4 text-xs sm:text-sm text-foreground">
          <Info className="h-5 w-5 shrink-0 text-[#A8530F] mt-0.5" />
          <div className="leading-relaxed">
            <strong className="font-semibold text-foreground">Prinsip Ketepatan Waktu:</strong> Estimasi 14 hari kerja berlaku untuk paket Bisnis standar dengan asumsi materi dasar (daftar harga dan kontak) dikirimkan sesuai jadwal. Kami tidak menggunakan indikator kemajuan palsu; setiap langkah memiliki berkas luaran (output) nyata yang bisa Anda verifikasi.
          </div>
        </div>
      </section>

      {/* Interactive Native Details Steps */}
      <section className="container mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-4">
          {PROCESS_TIMELINE.map((step, index) => (
            <details
              key={step.slug}
              open={index === 0}
              className="group rounded-xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-primary/40 open:ring-1 open:ring-primary/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                    0{step.step}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-foreground sm:text-lg">
                        {step.name}
                      </h2>
                      <span className="inline-flex items-center gap-1 rounded-md bg-accent/20 px-2 py-0.5 text-xs font-semibold text-[#A8530F]">
                        <Clock className="h-3 w-3" />
                        {step.dayRange}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-1 group-open:hidden">
                      Target: {step.targetOutput}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180">
                  <ChevronDown className="h-5 w-5" />
                </div>
              </summary>

              {/* Expanded Content inside native details */}
              <div className="mt-6 border-t border-border pt-6">
                {/* Target Output Banner */}
                <div className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/40 p-3.5 text-xs sm:text-sm text-foreground">
                  <FileText className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <div>
                    <span className="font-semibold text-foreground">Luaran Resmi Tahap Ini: </span>
                    <span className="text-foreground/90">{step.targetOutput}</span>
                  </div>
                </div>

                {/* Two-Column Task Matrix */}
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {/* Our Responsibilities */}
                  <div className="rounded-lg border border-border bg-card p-4">
                    <div className="flex items-center gap-2 border-b border-border pb-2 text-xs font-bold uppercase tracking-wider text-primary">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      Pekerjaan Andalan Tech
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {step.ourTasks.map((task, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-foreground">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Client Responsibilities */}
                  <div className="rounded-lg border border-border bg-card p-4">
                    <div className="flex items-center gap-2 border-b border-border pb-2 text-xs font-bold uppercase tracking-wider text-[#A8530F]">
                      <UserCheck className="h-4 w-4 text-[#A8530F]" />
                      Yang Perlu Disiapkan Klien
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {step.clientTasks.map((task, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-foreground">
                          <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent mt-2" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {step.notes && (
                  <p className="mt-4 text-xs italic text-muted-foreground border-l-2 border-accent pl-3">
                    Catatan: {step.notes}
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Guarantee & Transparency Grid */}
      <section className="border-t border-border bg-muted/30 px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Tiga Komitmen Kerja Tanpa Retorika
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Standar baku komunikasi dan pelaksanaan proyek yang kami jaga setiap saat.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                1. Pelunasan di Akhir
              </div>
              <h3 className="mt-2 text-base font-bold text-foreground">
                Bayar Sisa Setelah Disetujui
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Termin pelunasan 50% hanya kami tagihkan setelah Anda mencoba website di ponsel Anda sendiri dan menyatakan cocok.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A8530F]">
                2. Satu Titik Kontak (PIC)
              </div>
              <h3 className="mt-2 text-base font-bold text-foreground">
                Tanpa Birokrasi Tiket
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Anda terhubung langsung ke developer yang mengerjakan proyek Anda via WhatsApp. Tidak perlu menunggu sistem antrean tiket atau customer service perantara.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                3. Garansi 30 Hari
              </div>
              <h3 className="mt-2 text-base font-bold text-foreground">
                Pendampingan Pasca Tayang
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Setelah tayang, kami tetap mendampingi Anda selama 30 hari untuk perbaikan salah ketik, penggantian nomor kontak, atau bantuan teknis tanpa biaya tambahan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="container mx-auto max-w-4xl px-4 py-16">
        <div className="rounded-xl border border-primary bg-primary p-8 text-center text-primary-foreground sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Siap Memulai Proyek Website Bisnis Anda?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-primary-foreground/80">
            Kirimkan deskripsi singkat mengenai usaha Anda. Kami akan membalas dengan estimasi jadwal pengerjaan dan rekomendasi paket yang paling hemat.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={waLink("Halo, saya ingin memulai pembuatan website sesuai alur kerja 14 hari")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
              <MessageCircle className="h-4 w-4" />
              Mulai Konsultasi via WhatsApp
            </a>
            <Link
              href="/paket"
              className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 bg-transparent px-5 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
              Lihat Rincian Biaya Paket <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
