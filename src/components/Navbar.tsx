"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { liveSkorWebUrl } from "@/lib/demo/live";

const MASALAH_LINKS = [
  {
    href: "/mulai/jualan-online",
    label: "Jualan Online",
    desc: "Katalog produk & pesanan WhatsApp tanpa potongan komisi",
  },
  {
    href: "/mulai/terima-booking",
    label: "Terima Booking",
    desc: "Reservasi jadwal otomatis untuk klinik, salon, atau servis",
  },
  {
    href: "/mulai/muncul-di-google",
    label: "Muncul di Google",
    desc: "Profil resmi & peta lokasi agar bisnis mudah dicari",
  },
  {
    href: "/mulai/belum-tahu",
    label: "Belum Tahu, Bantu Pilihkan",
    desc: "Konsultasi objektif untuk memetakan kebutuhan awal",
  },
];

const TRUST_LINKS = [
  {
    href: "/proses",
    label: "Alur Kerja 14 Hari",
    desc: "Jadwal transparan dari hari pertama sampai website tayang",
  },
  {
    href: "/bukti",
    label: "Bukti & Garansi",
    desc: "Harga publik, garansi revisi 30 hari, ukuran halaman terukur",
  },
  {
    href: "/catatan-produksi",
    label: "Catatan Produksi",
    desc: "Perbandingan sebelum–sesudah dan standar pengerjaan kami",
  },
  {
    href: "/tanya-jawab",
    label: "Tanya Jawab",
    desc: "Jawaban jujur untuk keberatan & pertanyaan umum klien",
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<null | "masalah" | "trust">(null);
  const navRef = useRef<HTMLElement>(null);
  const skorWebUrl = liveSkorWebUrl();

  // Tutup dropdown jika klik di luar atau tekan Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownOpen(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(null);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
      <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center shrink-0 rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <Image
            src="/logotext.png"
            alt="Andalan Tech"
            width={150}
            height={40}
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-foreground">
          <Link
            href="/"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
            Beranda
          </Link>

          {/* Dropdown Bahasa Masalah (Ide #10) */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setDropdownOpen((prev) => (prev === "masalah" ? null : "masalah"))
              }
              aria-expanded={dropdownOpen === "masalah"}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
              <span>Mulai</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen === "masalah" ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen === "masalah" && (
              <div className="absolute left-0 mt-3 w-80 rounded-2xl border border-neutral-200 bg-white p-2.5 shadow-lg ring-1 ring-black/5">
                <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Pilih Masalah Bisnis Anda
                </div>
                <div className="space-y-1">
                  {MASALAH_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(null)}
                      className="block rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-neutral-100 focus-visible:bg-neutral-100 focus-visible:outline-none">
                      <div className="text-sm font-semibold text-neutral-900">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-xs text-neutral-500 leading-snug">
                        {item.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/demo"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
            Demo
          </Link>
          <Link
            href="/paket"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
            Paket
          </Link>

          {/* Dropdown Cara Kerja & Bukti */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setDropdownOpen((prev) => (prev === "trust" ? null : "trust"))
              }
              aria-expanded={dropdownOpen === "trust"}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
              <span>Cara Kerja</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen === "trust" ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen === "trust" && (
              <div className="absolute left-0 mt-3 w-80 rounded-2xl border border-neutral-200 bg-white p-2.5 shadow-lg ring-1 ring-black/5">
                <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Transparansi &amp; Bukti
                </div>
                <div className="space-y-1">
                  {TRUST_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(null)}
                      className="block rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-neutral-100 focus-visible:bg-neutral-100 focus-visible:outline-none">
                      <div className="text-sm font-semibold text-neutral-900">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-xs text-neutral-500 leading-snug">
                        {item.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {skorWebUrl && (
            <a
              href={skorWebUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
              Cek Skor Web
            </a>
          )}

          <Link
            href="/#contact"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
            Kontak
          </Link>
        </nav>

        {/* Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://wa.me/6287745968545"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            Konsultasi Gratis
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div id="mobile-menu" className="lg:hidden border-t border-border bg-background max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Navigasi mobile" className="container mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1 text-sm font-medium text-foreground">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-2 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Beranda
            </Link>

            {/* Sub-menu Masalah di Mobile */}
            <div className="my-1 rounded-xl bg-neutral-50 p-2.5 border border-neutral-200">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Mulai Sesuai Kebutuhan
              </div>
              <div className="mt-1 flex flex-col gap-1">
                {MASALAH_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2.5 py-2 text-xs text-neutral-800 hover:bg-neutral-200/60 transition-colors">
                    <span className="font-semibold block">{item.label}</span>
                    <span className="text-[11px] text-neutral-500 block truncate">
                      {item.desc}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/demo"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-2 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Demo
            </Link>
            <Link
              href="/paket"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-2 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Paket
            </Link>

            {/* Sub-menu Cara Kerja & Bukti di Mobile */}
            <div className="my-1 rounded-xl bg-neutral-50 p-2.5 border border-neutral-200">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Transparansi &amp; Bukti
              </div>
              <div className="mt-1 grid grid-cols-2 gap-1">
                {TRUST_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-200/60 transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {skorWebUrl && (
              <a
                href={skorWebUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-2 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                Cek Skor Web Gratis
              </a>
            )}

            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-2 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Kontak
            </Link>
            <a
              href="https://wa.me/6287745968545"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Konsultasi Gratis
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
