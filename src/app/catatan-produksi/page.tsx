import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Info, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/demo/wa";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { PRODUCTION_NOTES } from "@/lib/demo/production-notes";
import { ComparisonSlider } from "@/components/production/ComparisonSlider";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Catatan Produksi Sebelum & Sesudah",
  description:
    "Catatan produksi internal pembuatan demo website UMKM Andalan Tech: perbandingan versi awal vs versi akhir, alasan perubahan desain, dan trade-off fungsional.",
  path: "/catatan-produksi",
  ogDescription:
    "Transparansi proses desain internal Andalan Tech: membuang elemen berat dan foto stok palsu demi kecepatan serta kejujuran informasi.",
});

const catatanBreadcrumb = buildBreadcrumbJsonLd([
  { name: "Beranda", path: "/" },
  { name: "Catatan Produksi", path: "/catatan-produksi" },
]);

export default function CatatanProduksiPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={catatanBreadcrumb} />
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
              href="/proses"
              className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              Alur 14 Hari
            </Link>
            <Link
              href="/tanya-jawab"
              className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              Tanya Jawab
            </Link>
            <Link
              href="/demo"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              Lihat Demo
            </Link>
            <a
              href={waLink("Halo, saya membaca catatan produksi Andalan Tech dan ingin konsultasi")}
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
            Eksperimen & Dokumentasi Desain
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Catatan Produksi: Sebelum ke Sesudah
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-primary-foreground/80">
            Melihat keputusan nyata di balik pembuatan demo website: kenapa kami membuang foto stok studio, menghapus formulir panjang, dan mematikan video latar demi kecepatan akses pelanggan Anda.
          </p>
        </div>
      </section>

      {/* Notice Banner */}
      <section className="container mx-auto max-w-5xl px-4 pt-10">
        <div className="flex items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4 text-xs sm:text-sm text-foreground">
          <Info className="h-5 w-5 shrink-0 text-[#A8530F] mt-0.5" />
          <div className="leading-relaxed">
            <strong className="font-semibold text-foreground">Keterangan Transparansi:</strong> Seluruh entri di bawah ini adalah catatan proses kerja dari <em>prototipe demo internal</em> yang kami kembangkan di lab Andalan Tech. Kami tidak menampilkan logo klien atau klaim kenaikan omzet yang tidak dapat dibuktikan secara independen.
          </div>
        </div>
      </section>

      {/* Comparison Sliders List */}
      <section className="container mx-auto max-w-5xl px-4 py-12">
        <div className="space-y-12">
          {PRODUCTION_NOTES.map((note) => (
            <ComparisonSlider key={note.id} note={note} />
          ))}
        </div>
      </section>

      {/* Why We Work This Way */}
      <section className="border-t border-border bg-muted/30 px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Tiga Pelajaran Utama dari Catatan Produksi
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Standar yang kami terapkan untuk setiap website yang kami bangun.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A8530F]">
                1. Kejujuran Visual
              </div>
              <h3 className="mt-2 text-base font-bold text-foreground">
                Tolak Foto Stok Menipu
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Foto ponsel yang jujur dengan pencahayaan rapi jauh lebih dipercaya pembeli daripada gambar studio luar negeri yang tidak sesuai dengan produk aslinya.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                2. Kecepatan di Jaringan 4G
              </div>
              <h3 className="mt-2 text-base font-bold text-foreground">
                Buka di Bawah 1 Detik
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Animasi dan video berat sering kali dibanggakan oleh desainer, namun hanya membuat ponsel pengguna panas dan memakan kuota internet pelanggan.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A8530F]">
                3. Hapus Hambatan Transaksi
              </div>
              <h3 className="mt-2 text-base font-bold text-foreground">
                Pangkas Kolom Berbelit
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                Calon pembeli yang butuh servis cepat tidak mau mengisi 8 kolom formulir. Satu tombol WhatsApp langsung dengan pesan otomatis terisi menghasilkan kontak nyata.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="container mx-auto max-w-5xl px-4 py-16">
        <div className="rounded-xl border border-primary bg-primary p-8 text-center text-primary-foreground sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ingin Website yang Cepat dan Mengutamakan Penjualan?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-primary-foreground/80">
            Kami siap membedah kebutuhan usaha Anda dan menentukan tata letak paling efisien tanpa ornamen yang mubazir.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={waLink("Halo, saya ingin konsultasi pembuatan website yang praktis untuk usaha saya")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
              <MessageCircle className="h-4 w-4" />
              Konsultasi via WhatsApp
            </a>
            <Link
              href="/proses"
              className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 bg-transparent px-5 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
              Pelajari Alur Kerja 14 Hari <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
