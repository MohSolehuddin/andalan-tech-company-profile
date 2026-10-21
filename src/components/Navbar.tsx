"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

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

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Tutup dropdown jika klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
      <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <Image
            src="/logotext.png"
            alt="Andalan Tech"
            width={150}
            height={40}
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-foreground">
          <Link
            href="/"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
            Beranda
          </Link>

          {/* Dropdown Bahasa Masalah (Ide #10) */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
              <span>Mulai Sesuai Kebutuhan</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 mt-3 w-80 rounded-2xl border border-neutral-200 bg-white p-2.5 shadow-lg ring-1 ring-black/5 animate-in fade-in-50 zoom-in-95">
                <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Pilih Masalah Bisnis Anda
                </div>
                <div className="space-y-1">
                  {MASALAH_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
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
          <a
            href="#contact"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xs">
            Kontak
          </a>
        </nav>

        {/* Primary CTA */}
        <div className="flex items-center gap-2">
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
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-border bg-background">
          <nav className="container mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1 text-sm font-medium text-foreground">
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
                    className="rounded-lg px-2.5 py-1.5 text-xs text-neutral-800 hover:bg-neutral-200/60 transition-colors">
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
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-2 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Kontak
            </a>
            <a
              href="https://wa.me/6287745968545"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Konsultasi Gratis
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
