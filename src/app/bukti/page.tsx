import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  FileText,
  Globe2,
  MessageCircle,
  RefreshCw,
  Ruler,
} from "lucide-react";
import { formatIDR, PACKAGE_TIERS } from "@/lib/pricing";
import { waLink } from "@/lib/demo/wa";
import sizes from "@/lib/demo/sizes.json";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Bukti & Garansi yang Bisa Anda Periksa",
  description:
    "Harga publik, garansi revisi 30 hari, kepemilikan domain dan hosting atas nama klien, serta ukuran halaman demo yang bisa Anda periksa sendiri.",
  path: "/bukti",
});

const buktiBreadcrumb = buildBreadcrumbJsonLd([
  { name: "Beranda", path: "/" },
  { name: "Bukti & Garansi", path: "/bukti" },
]);

type SizeReport = {
  generatedAt?: string;
  routes?: Record<string, { fullKb?: number; liteKb?: number }>;
};

const sizeReport = sizes as SizeReport;
const demoSize = sizeReport.routes?.["/demo"];
const fullKb =
  typeof demoSize?.fullKb === "number" && demoSize.fullKb > 0
    ? demoSize.fullKb
    : null;
const liteKb =
  typeof demoSize?.liteKb === "number" && demoSize.liteKb > 0
    ? demoSize.liteKb
    : null;
const measuredAt = sizeReport.generatedAt
  ? new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(sizeReport.generatedAt))
  : null;

const formatKb = (value: number) =>
  `${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(
    Math.round(value)
  )} KB`;

const policyItems = [
  {
    icon: RefreshCw,
    title: "Garansi revisi 30 hari",
    detail:
      "Revisi dikerjakan dalam masa garansi 30 hari setelah website diserahterimakan. Ruang lingkup revisi mengikuti kesepakatan tertulis di kontrak.",
  },
  {
    icon: Globe2,
    title: "Domain & hosting atas nama klien",
    detail:
      "Pendaftaran domain dan akun hosting memakai data klien. Kami membantu proses teknisnya, tetapi kepemilikan dan akses tetap berada di tangan Anda.",
  },
  {
    icon: FileText,
    title: "Kontrak sebelum pembayaran",
    detail:
      "Lingkup pekerjaan, harga, dan tenggat dituangkan tertulis sebelum DP dibayar. Tidak ada pekerjaan yang dimulai hanya berdasarkan janji lisan.",
  },
];

export default function BuktiPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={buktiBreadcrumb} />
      <nav className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/paket"
              className="rounded-sm text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Paket &amp; Harga
            </Link>
            <a
              href={waLink(
                "Halo, saya ingin meminta salinan kontrak dan memeriksa detail bukti layanan Andalan Tech"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section className="border-b border-border bg-neutral-50 px-4 py-16">
          <div className="container mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#A8530F]">
              Bukti
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl">
              Yang bisa Anda periksa sendiri
            </h1>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-neutral-700 md:text-lg">
              Tidak perlu percaya klaim di halaman ini. Harga, masa revisi,
              kepemilikan domain, dan berat halaman di bawah bisa Anda cocokkan
              dengan halaman paket, laporan build, dan kontrak saat konsultasi.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="harga-publik"
          className="px-4 py-16">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="harga-publik"
                  className="text-3xl font-bold text-neutral-900">
                  Harga publik
                </h2>
                <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-neutral-700">
                  Angka ini dibaca langsung dari sumber yang sama dengan halaman
                  paket, bukan daftar terpisah yang bisa berubah diam-diam.
                </p>
              </div>
              <Link
                href="/paket"
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2">
                Bandingkan paket
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-neutral-200">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">
                  Daftar harga paket pembuatan website Andalan Tech
                </caption>
                <thead className="bg-neutral-100">
                  <tr>
                    <th
                      scope="col"
                      className="px-5 py-3 text-sm font-semibold text-neutral-900">
                      Paket
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-sm font-semibold text-neutral-900">
                      Cakupan
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-right text-sm font-semibold text-neutral-900">
                      Buat pertama
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-right text-sm font-semibold text-neutral-900">
                      Perpanjangan/tahun
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 bg-white">
                  {PACKAGE_TIERS.map((tier) => (
                    <tr key={tier.id}>
                      <th
                        scope="row"
                        className="px-5 py-4 text-base font-semibold text-neutral-900">
                        {tier.name}
                      </th>
                      <td className="px-5 py-4 text-base text-neutral-700">
                        {tier.scope}
                      </td>
                      <td className="px-5 py-4 text-right text-base font-semibold tabular-nums text-neutral-900">
                        {formatIDR(tier.firstPrice)}
                      </td>
                      <td className="px-5 py-4 text-right text-base tabular-nums text-neutral-700">
                        {formatIDR(tier.renewalPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-neutral-600">
              Harga bersifat indikatif. Penawaran final, termasuk penyesuaian
              lingkup, ditulis di kontrak sebelum pekerjaan dimulai.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="kebijakan"
          className="border-y border-neutral-200 bg-neutral-50 px-4 py-16">
          <div className="container mx-auto max-w-6xl">
            <h2
              id="kebijakan"
              className="text-3xl font-bold text-neutral-900">
              Kebijakan yang bisa dipegang
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-neutral-700">
              Tiga hal ini yang paling sering ditanyakan sebelum membayar. Kami
              tuliskan batasnya, bukan hanya janjinya.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {policyItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-neutral-200 bg-white p-6">
                  <item.icon
                    className="h-6 w-6 text-[#A8530F]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-neutral-700">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-5">
              <FileText
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-800"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-semibold text-amber-950">
                  Contoh kontrak menyusul
                </h3>
                <p className="mt-1 max-w-[75ch] text-base leading-relaxed text-amber-950">
                  Belum ada PDF contoh kontrak yang bisa diunduh dari halaman
                  ini. Kami tidak menampilkan tautan unduhan sampai dokumennya
                  benar-benar tersedia. Salinan kontrak bisa diminta saat
                  konsultasi via WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        {fullKb !== null ? (
          <section aria-labelledby="ukuran-halaman" className="px-4 py-16">
            <div className="container mx-auto max-w-5xl">
              <h2
                id="ukuran-halaman"
                className="text-3xl font-bold text-neutral-900">
                Berat halaman, bukan perkiraan
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-neutral-700">
                Angka ini berasal dari laporan build yang sama dengan yang
                dipakai halaman demo, bukan tebakan dari tangkapan layar.
              </p>

              <div className="mt-8 flex flex-col gap-6 rounded-xl border border-neutral-200 bg-white p-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Ruler
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#A8530F]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm text-neutral-600">
                      Halaman /demo, ukuran penuh
                    </p>
                    <p className="mt-1 text-3xl font-bold tabular-nums text-neutral-900">
                      {formatKb(fullKb)}
                    </p>
                    {liteKb !== null ? (
                      <p className="mt-1 text-sm text-neutral-600">
                        Versi hemat gambar: {formatKb(liteKb)}
                      </p>
                    ) : null}
                  </div>
                </div>

                <Link
                  href="/demo"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 sm:ml-auto">
                  Buka halaman demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {measuredAt ? (
                <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-neutral-600">
                  Diukur {measuredAt} dari hasil build. Ukuran dapat berbeda
                  sedikit tergantung cache dan jaringan.
                </p>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className="border-t border-neutral-200 bg-neutral-50 px-4 py-16">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-neutral-900">
              Kalau buktinya belum ada
            </h2>
            <p className="mt-3 max-w-[75ch] text-base leading-relaxed text-neutral-700">
              Kami tidak menampilkan logo klien, testimoni yang tidak bisa
              dilacak, atau dokumen yang belum dibuat. Halaman ini hanya memuat
              hal yang bisa Anda periksa dari halaman paket, laporan build, dan
              kontrak yang kami kirim.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Harga bisa dicocokkan dengan halaman /paket.",
                "Masa revisi dan kepemilikan domain tertulis di kontrak.",
                "Ukuran halaman diambil dari laporan build yang dipublikasikan.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#A8530F]"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-relaxed text-neutral-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
