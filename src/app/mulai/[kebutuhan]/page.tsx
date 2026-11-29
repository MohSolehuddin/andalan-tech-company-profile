import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle, HelpCircle } from "lucide-react";
import { demoItems } from "@/lib/demo/demos";
import type { DemoItem } from "@/lib/demo/types";
import { getDemoFit } from "@/lib/demo/fits";
import { formatIDR, tierBadgeClass, tierById } from "@/lib/pricing";
import { waLink } from "@/lib/demo/wa";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/seo";

interface KebutuhanConfig {
  slug: string;
  navLabel: string;
  title: string;
  pageTitle: string;
  metaDesc: string;
  leadText: string;
  recommendedTierId: "starter" | "bisnis" | "pro";
  tierReason: string;
  demoSlugs: string[];
  waMessage: string;
}

export const KEBUTUHAN_CONFIGS: Record<string, KebutuhanConfig> = {
  "jualan-online": {
    slug: "jualan-online",
    navLabel: "Saya mau jualan online",
    title: "Website untuk Jualan Online & Terima Pesanan Langsung",
    pageTitle: "Website Jualan Online Tanpa Potongan Komisi — Andalan Tech",
    metaDesc:
      "Buat website katalog produk dengan sistem pesanan langsung masuk ke WhatsApp Anda. Bebas komisi per transaksi.",
    leadText:
      "Tampilkan katalog produk rapi dengan foto, harga, dan varian. Calon pembeli bisa memilih barang dan mengirimkan daftar belanja langsung ke nomor WhatsApp bisnis Anda tanpa potongan komisi marketplace.",
    recommendedTierId: "bisnis",
    tierReason:
      "Paket Bisnis sudah mencakup katalog interaktif hingga puluhan produk, formulir varian, dan navigasi multi-halaman yang nyaman dijelajahi pelanggan dari HP.",
    demoSlugs: ["toko", "warung", "bakery", "katering", "fashion", "elektronik", "oleh-oleh", "toko-kue"],
    waMessage:
      "Halo Andalan Tech, saya ingin konsultasi pembuatan website untuk jualan online produk saya. Bagaimana alur pemesanan dan katalognya?",
  },
  "terima-booking": {
    slug: "terima-booking",
    navLabel: "Saya mau terima booking",
    title: "Website untuk Terima Reservasi & Booking Jadwal Otomatis",
    pageTitle: "Website Booking & Reservasi Jadwal Usaha — Andalan Tech",
    metaDesc:
      "Solusi website untuk klinik, salon, bengkel, dan rental dengan jadwal pemesanan transparan dan konfirmasi ke WhatsApp.",
    leadText:
      "Hentikan chat manual bolak-balik hanya untuk tanya jadwal kosong. Pelanggan bisa melihat daftar layanan, durasi perawatan, estimasi biaya, dan mengajukan janji temu langsung dari perangkat mereka.",
    recommendedTierId: "bisnis",
    tierReason:
      "Paket Bisnis menyediakan struktur jadwal, daftar layanan terpisah per kategori, dan formulir pengajuan reservasi yang langsung diteruskan ke staf admin Anda.",
    demoSlugs: ["klinik", "salon", "barbershop", "bengkel", "dokter-gigi", "spa", "rental-mobil", "fotografi"],
    waMessage:
      "Halo Andalan Tech, saya ingin konsultasi pembuatan website dengan alur booking atau reservasi jadwal untuk usaha saya.",
  },
  "muncul-di-google": {
    slug: "muncul-di-google",
    navLabel: "Saya mau muncul di Google",
    title: "Website Profil Resmi agar Bisnis Anda Mudah Ditemukan di Google",
    pageTitle: "Website Profil Usaha agar Muncul di Google — Andalan Tech",
    metaDesc:
      "Bangun kredibilitas usaha lokal dengan website resmi, integrasi Google Search Console, peta lokasi, dan nomor kontak terverifikasi.",
    leadText:
      "Ketika pelanggan mencari jasa atau produk Anda di Google, pastikan yang muncul adalah alamat resmi, nomor WhatsApp pemilik langsung, dan jam buka yang valid. Bukan informasi kadaluwarsa atau pesaing.",
    recommendedTierId: "starter",
    tierReason:
      "Paket Starter sudah sangat ideal untuk profil usaha cepat: 1 halaman ringkas berkecepatan tinggi, integrasi Google Search Console dasar, domain .com/.id, dan peta lokasi yang jelas.",
    demoSlugs: ["apotek", "kontraktor", "logistik", "legal", "toko-madura", "percetakan", "interior", "bangunan"],
    waMessage:
      "Halo Andalan Tech, saya ingin usaha saya punya website profil resmi agar mudah dicari dan muncul di Google saat calon pelanggan mencari.",
  },
  "belum-tahu": {
    slug: "belum-tahu",
    navLabel: "Saya belum tahu, bantu pilihkan",
    title: "Belum Tahu Harus Mulai dari Mana? Kami Bantu Petakan Kebutuhan Anda",
    pageTitle: "Konsultasi Kebutuhan Website Usaha — Andalan Tech",
    metaDesc:
      "Tidak semua usaha butuh website mahal atau rumit. Konsultasikan model usaha Anda, kami beri saran objektif tanpa paksaan paket.",
    leadText:
      "Banyak pemilik usaha ragu karena takut salah beli paket atau fiturnya tidak terpakai. Kami bantu telaah alur pelanggan Anda sekarang, apakah cukup satu halaman profil atau butuh katalog yang lebih lengkap.",
    recommendedTierId: "starter",
    tierReason:
      "Untuk yang baru pertama kali memiliki website, kami selalu menyarankan mulai dari paket paling ekonomis (Starter) terlebih dahulu. Jika usaha berkembang, halaman dan fitur bisa ditambah kapan saja tanpa membuat ulang dari nol.",
    demoSlugs: ["warung", "toko", "klinik", "bengkel", "laundry", "kafe"],
    waMessage:
      "Halo Andalan Tech, saya baru pertama kali ingin membuat website dan masih belum tahu fitur apa saja yang tepat untuk usaha saya. Boleh bantu konsultasi?",
  },
};

export function generateStaticParams() {
  return [
    { kebutuhan: "jualan-online" },
    { kebutuhan: "terima-booking" },
    { kebutuhan: "muncul-di-google" },
    { kebutuhan: "belum-tahu" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kebutuhan: string }>;
}): Promise<Metadata> {
  const { kebutuhan } = await params;
  const config = KEBUTUHAN_CONFIGS[kebutuhan];
  if (!config) {
    return {
      title: "Kebutuhan Website",
      robots: { index: false, follow: true },
    };
  }

  return buildPageMetadata({
    title: config.pageTitle,
    description: config.metaDesc,
    path: `/mulai/${config.slug}`,
  });
}

export default async function KebutuhanPage({
  params,
}: {
  params: Promise<{ kebutuhan: string }>;
}) {
  const { kebutuhan } = await params;
  const config = KEBUTUHAN_CONFIGS[kebutuhan];

  if (!config) {
    notFound();
  }

  // Ambil demo yang relevan
  const relevantDemos: DemoItem[] = config.demoSlugs
    .map((slug) => demoItems.find((d) => d.slug === slug))
    .filter((d): d is DemoItem => Boolean(d));

  const recommendedTier = tierById(config.recommendedTierId);
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: config.navLabel, path: `/mulai/${config.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <JsonLd data={breadcrumbSchema} />
      {/* Hero Problem-Oriented */}
      <section className="border-b border-neutral-200 bg-neutral-950 px-4 py-16 text-white md:py-20">
        <div className="container mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-neutral-400">
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <span className="text-neutral-500">Mulai Sesuai Kebutuhan</span>
            <span>/</span>
            <span className="text-neutral-200 font-medium">{config.navLabel}</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-neutral-200">
            Fokus Masalah: {config.navLabel}
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl md:leading-tight">
            {config.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-300 md:text-lg">
            {config.leadText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={waLink(config.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>Konsultasi Kebutuhan Ini via WhatsApp</span>
            </a>
            <a
              href="#demo-relevan"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-700">
              Lihat Contoh Demo Relevan
            </a>
          </div>
        </div>
      </section>

      {/* 4 Bahasa Masalah Switcher Tabs */}
      <section className="border-b border-neutral-200 bg-white px-4 py-3">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="mr-2 font-semibold text-neutral-500">Kebutuhan lain:</span>
            {Object.values(KEBUTUHAN_CONFIGS).map((item) => {
              const isCurrent = item.slug === config.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/mulai/${item.slug}`}
                  className={`rounded-full px-3.5 py-1.5 font-medium transition-all ${
                    isCurrent
                      ? "bg-neutral-900 text-white shadow-2xs"
                      : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                  }`}>
                  {item.navLabel}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto max-w-6xl px-4 pt-12 space-y-16">
        {/* Recommended Package Card */}
        {recommendedTier && (
          <section
            aria-label="Paket yang Direkomendasikan"
            className="rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-800">
                  Paket Paling Direkomendasikan
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                  Paket {recommendedTier.name} — {recommendedTier.scope}
                </h2>
                <p className="text-sm leading-relaxed text-neutral-600">
                  {config.tierReason}
                </p>

                <div className="pt-2">
                  <div className="text-sm font-semibold text-neutral-900 mb-2">
                    Fitur yang Anda dapatkan:
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2 text-xs text-neutral-700">
                    {recommendedTier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-xl border border-neutral-200 bg-neutral-50 p-6 lg:w-80 shrink-0">
                <div className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">
                  Biaya Pembuatan
                </div>
                <div className="mt-1 text-2xl font-extrabold text-neutral-900">
                  {formatIDR(recommendedTier.firstPrice)}
                </div>
                <div className="mt-0.5 text-xs text-neutral-500">
                  Perpanjangan tahun berikutnya {formatIDR(recommendedTier.renewalPrice)}/tahun
                </div>

                <a
                  href={waLink(
                    `Halo Andalan Tech, saya ingin memesan website Paket ${recommendedTier.name} untuk kebutuhan: ${config.navLabel}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900">
                  <MessageCircle className="h-4 w-4" />
                  <span>Pilih Paket Ini</span>
                </a>

                <Link
                  href="/paket"
                  className="mt-3 text-center text-xs font-medium text-neutral-600 underline underline-offset-4 hover:text-neutral-900">
                  Bandingkan dengan paket lain
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Relevant Demo Section */}
        <section id="demo-relevan" className="space-y-6">
          <div className="flex flex-col gap-1 border-b border-neutral-200 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                Contoh Demo Website Terkait
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Semua demo di bawah memakai alur yang sesuai dengan kebutuhan &ldquo;{config.navLabel}&rdquo;.
              </p>
            </div>
            <Link
              href="/demo"
              className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-800 hover:underline">
              <span>Lihat semua 62 demo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relevantDemos.map((demo) => {
              const tier = tierById(demo.package);
              const fit = getDemoFit(demo);

              return (
                <div
                  key={demo.slug}
                  className="flex flex-col rounded-2xl border border-neutral-200 bg-white shadow-sm overflow-hidden transition-all hover:border-neutral-300 hover:shadow-md">
                  <div
                    className={`relative h-40 overflow-hidden border-b border-neutral-200 bg-linear-to-br ${demo.accentBg}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/demo/preview/${demo.slug}.webp`}
                      alt={`Pratinjau website ${demo.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        {demo.niche}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider border ${tierBadgeClass(
                          demo.package
                        )}`}>
                        {demo.package}
                      </span>
                    </div>

                    {tier && (
                      <div className="mt-2 text-xs text-neutral-600">
                        {formatIDR(tier.firstPrice)} · perpanjangan {formatIDR(tier.renewalPrice)}/thn
                      </div>
                    )}

                    <h3 className="mt-2 text-xl font-bold text-neutral-900">
                      {demo.name}
                    </h3>

                    <p className="mt-2 flex-1 text-sm text-neutral-600">
                      {demo.description}
                    </p>

                    {/* Fit Information */}
                    <div className="mt-4 space-y-2 border-t border-neutral-100 pt-3 text-xs">
                      <div>
                        <span className="font-semibold text-neutral-900 block">
                          Cocok untuk:
                        </span>
                        <ul className="mt-1 space-y-0.5 text-neutral-600">
                          {fit.good.slice(0, 2).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-neutral-400 select-none">•</span>
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="font-semibold text-neutral-700 block">
                          Sebaiknya tidak untuk:
                        </span>
                        <ul className="mt-1 space-y-0.5 text-neutral-500">
                          {fit.notFor.slice(0, 2).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-neutral-400 select-none">•</span>
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between">
                      <Link
                        href={`/demo/${demo.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 hover:underline">
                        Lihat demo <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* WhatsApp Consultation Contextual Callout */}
        <section className="rounded-2xl border border-neutral-300 bg-neutral-100 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-neutral-800 shadow-2xs">
            <HelpCircle className="h-6 w-6 text-emerald-600" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-neutral-900 sm:text-2xl">
            Ingin diskusi lebih lanjut mengenai kebutuhan &ldquo;{config.navLabel}&rdquo;?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-neutral-600">
            Kirimkan pertanyaan atau ceritakan kondisi usaha Anda saat ini. Kami akan membalas
            dengan estimasi realistis dan langkah awal yang paling masuk akal.
          </p>
          <div className="mt-6">
            <a
              href={waLink(config.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900">
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Kirim Pesan WhatsApp Sekarang</span>
            </a>
          </div>
        </section>
      </div>
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
