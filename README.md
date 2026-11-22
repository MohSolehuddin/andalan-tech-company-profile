# Andalan Tech — Company Profile & Demo Hub

Website marketing resmi **Andalan Tech** (web agency berbasis Situbondo untuk UMKM & bisnis Indonesia), dibangun dengan **Next.js 16**, **React 19**, **Tailwind CSS v4**, dan **pnpm**.

## Rute Utama

- `/` — Beranda (Hero, Manfaat, Portfolio pilihan, Batasan layanan, Harga transparan, Form kontak + fallback WhatsApp)
- `/demo` — Hub 62+ demo vertikal UMKM, pencocok kebutuhan 3 pertanyaan, dan band 12 demo proyek hidup (dari `andalan-go-kit`)
- `/demo/[slug]` — Halaman demo interaktif lengkap dengan mode latihan pelanggan, mode hemat kuota, dan QR share
- `/paket` — Rincian paket & simulator biaya transparan
- `/mulai/[kebutuhan]` — Halaman masuk berdasarkan masalah (`jualan-online`, `terima-booking`, `muncul-di-google`, `belum-tahu`)
- `/proses` — Alur kerja 14 hari kerja
- `/bukti` — Harga publik, garansi revisi 30 hari, dan ukuran halaman terukur
- `/catatan-produksi` — Perbandingan sebelum–sesudah & standar produksi
- `/tanya-jawab` — Jawaban jujur keberatan umum klien

## Variabel Environment

Lihat `.env.example`:

- `APP_DOMAIN` — Domain publik untuk metadata, `sitemap.xml`, dan `robots.txt` (default: `https://andalan.tech`)
- `NEXT_PUBLIC_DEMO_BASE` — Base URL instance `andalan-go-kit` (mis. `https://andalan.msytc.my.id`); ditanam saat `next build` untuk mengaktifkan tautan demo hidup & `/skor-web`
- `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_TO` — Konfigurasi SMTP untuk server action form kontak (`sendEmail`)

## Perintah Pengembangan

```bash
pnpm install
pnpm dev          # server lokal http://localhost:3000
pnpm test         # unit test logika murni (bun test)
pnpm lint         # ESLint
pnpm build        # build standalone (.next/standalone)
```
