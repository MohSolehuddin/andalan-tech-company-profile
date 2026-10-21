# ORD-10U — QR buka di HP, hemat kuota terukur, simulasi paket

## Lingkup
Lane U untuk ide #2, #7, dan #14 pada `docs/ORD-10.md`. Tanpa mengubah
`src/lib/pricing.ts` dan tanpa menyentuh berkas lane lain.

## Perubahan
- **#2 Buka di HP (`src/components/demo/QrShare.tsx`, `src/app/demo/layout.tsx`)**
  - Di perangkat pointer kasar (`matchMedia("(pointer: coarse)")`) dan Web Share
    API tersedia, tampil tombol "Buka di HP" yang memanggil `navigator.share`.
  - Di desktop, tampil QR kecil berisi URL demo, label "Buka di HP", dan strip
    "Dibuka di layar 390px — persis seperti pelanggan Anda melihatnya".
  - `scripts/gen-qr.mjs` membaca daftar item dari `src/lib/demo/demos.ts`,
    mengambil `slug` tiap item, lalu membuat `public/demo/qr/<slug>.svg`
    memakai paket `qrcode`. Basis URL memakai `NEXT_PUBLIC_SITE_URL` atau
    `APP_DOMAIN` (fallback `https://andalan.tech`). Hasil: 62 SVG.
- **#7 Hemat kuota (`src/components/demo-hub/SaveDataToggle.tsx`)**
  - Tampil di `/demo` saja. Saat aktif, gambar `/demo/preview/*` disembunyikan
    sehingga kartu berubah menjadi kartu teks.
  - Otomatis aktif bila `navigator.connection.saveData` bernilai true atau
    `prefers-reduced-data: reduce` terpenuhi; pengguna tetap bisa mematikannya.
  - Badge "Halaman ini X KB" hanya dirender bila `fullKb` ada dan > 0.
  - `scripts/size-report.mjs` membaca `.next/server/app/demo.html`, menjumlah
    aset JS/CSS (gzip), font, dan pratinjau yang dirujuk halaman, lalu menulis
    `src/lib/demo/sizes.json`. Tanpa `.next`, skrip menulis `routes: {}` agar
    badge tersembunyi.
  - Hasil build terakhir: 2.042 KB penuh, 281 KB tanpa gambar pratinjau.
- **#14 Simulasi paket (`src/components/pricing/PaketSimulator.tsx`,
  `src/app/paket/page.tsx`)**
  - Paket dasar Starter + lima toggle kebutuhan dengan delta harga: katalog
    produk, booking/reservasi, multi-bahasa, halaman tambahan, tulis konten.
  - Rincian baris, total besar, keterangan "Ini estimasi, bukan penawaran", dan
    tombol WhatsApp yang mengirim paket dasar + pilihan yang menyala.
  - Harga dasar dan delta katalog diturunkan dari `PACKAGE_TIERS`; format uang
    memakai `formatIDR`.

## Verifikasi
- `npx tsc --noEmit` → exit 0.
- `npm run build` → exit 0, 69 halaman ter-prerender.
- `npm run lint` → exit 1 karena satu error lama di
  `src/components/demo/oleh-oleh/OlehContact.tsx:89`
  (`@next/next/no-html-link-for-pages`), berkas di luar lane dan tidak diubah.
  Tidak ada error baru pada berkas lane U.
- `npm test` → `npm error Missing script: "test"` (repo belum punya skrip test).

## Catatan
- `pnpm-lock.yaml` tidak diubah; `qrcode` ditambahkan ke `package.json`.
- `public/demo/qr/**` dan `src/lib/demo/sizes.json` adalah hasil generate yang
  ikut disertakan di working tree (belum di-commit/push).
