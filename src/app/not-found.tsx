import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/demo/wa";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description:
    "Halaman yang Anda cari tidak tersedia. Kembali ke beranda, paket harga, atau katalog demo website Andalan Tech.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-16 text-center text-foreground">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#A8530F]">
        404 · Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        Alamat yang Anda buka tidak tersedia
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        Mungkin tautan sudah pindah atau salah ketik. Anda bisa langsung
        membuka katalog demo, daftar paket, atau bertanya lewat WhatsApp.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
        <Link
          href="/demo"
          className="inline-flex items-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted">
          Lihat 62+ Demo
        </Link>
        <Link
          href="/paket"
          className="inline-flex items-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted">
          Paket &amp; Harga
        </Link>
        <a
          href={waLink("Halo Andalan Tech, saya butuh bantuan mencari informasi website")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90">
          <MessageCircle className="h-4 w-4" />
          Chat WhatsApp
        </a>
      </div>
    </main>
  );
}
