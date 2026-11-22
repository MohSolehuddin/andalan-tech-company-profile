import Image from "next/image";
import Link from "next/link";
import { liveProyekUrl, liveSkorWebUrl } from "@/lib/demo/live";

const Footer = () => {
  const proyekUrl = liveProyekUrl();
  const skorWebUrl = liveSkorWebUrl();

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              <Image
                src="/logotext.png"
                alt="Andalan Tech"
                height={80}
                width={300}
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground">
              Jasa pembuatan website cepat, stabil, dan teroptimasi SEO untuk
              UMKM &amp; bisnis Indonesia.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Layanan &amp; Demo</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/paket"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Paket &amp; Harga
                </Link>
              </li>
              <li>
                <Link
                  href="/demo"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Katalog 62+ Demo
                </Link>
              </li>
              <li>
                <Link
                  href="/mulai/jualan-online"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Website Jualan Online
                </Link>
              </li>
              <li>
                <Link
                  href="/mulai/terima-booking"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Website Booking &amp; Reservasi
                </Link>
              </li>
              <li>
                <Link
                  href="/mulai/muncul-di-google"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Profil Bisnis &amp; SEO Lokal
                </Link>
              </li>
              {proyekUrl && (
                <li>
                  <a
                    href={proyekUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                    12 Demo Proyek Interaktif
                  </a>
                </li>
              )}
              {skorWebUrl && (
                <li>
                  <a
                    href={skorWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                    Cek Skor Website Gratis
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Transparansi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/proses"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Alur Kerja 14 Hari
                </Link>
              </li>
              <li>
                <Link
                  href="/bukti"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Bukti &amp; Garansi
                </Link>
              </li>
              <li>
                <Link
                  href="/catatan-produksi"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Catatan Produksi
                </Link>
              </li>
              <li>
                <Link
                  href="/tanya-jawab"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Tanya Jawab
                </Link>
              </li>
              <li>
                <Link
                  href="/#benefits"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Keunggulan Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                Email:{" "}
                <a
                  href="mailto:hello@andalan.tech"
                  className="hover:text-primary underline underline-offset-2 transition-colors">
                  hello@andalan.tech
                </a>
              </li>
              <li>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/6287745968545"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary underline underline-offset-2 transition-colors">
                  +62 877 4596 8545
                </a>
              </li>
              <li>Situbondo, Indonesia (Remote seluruh Indonesia)</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Andalan Tech. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
