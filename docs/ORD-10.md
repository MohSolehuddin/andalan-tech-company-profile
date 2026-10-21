# ORD-10 — Batch 8: 15 ide diferensiasi compro (gelombang 1: 9 ide)

Sumber: `andalan-go-kit/docs/ideas/IDE-DIFERENSIASI-15.md`. Repo: `andalan-tech-company-profile`, branch dasar `feat/portfolio-demos`.

## Aturan lane
- Bahasa UI Indonesia, tanpa emoji, tanpa ikon sparkle/AI-ish.
- Tanpa dependency baru KECUALI `qrcode` (khusus lane U, untuk QR asli).
- Jangan menyentuh `docs/`, `src/lib/demo/items/**`, atau file lane lain.
- Jangan commit/push. Parent yang merge. **Jangan deploy**.
- Verifikasi: `npx tsc --noEmit` wajib exit 0.

## Kepemilikan file (gelombang 1)
Lane T: `src/lib/demo/types.ts`, `src/lib/demo/fits.ts` (baru), `src/lib/demo/match.ts` (baru),
`src/components/demo-hub/DemoMatcher.tsx` (baru), `src/components/demo-hub/DemoHubList.tsx`,
`src/app/demo/page.tsx`, `src/app/mulai/[kebutuhan]/page.tsx` (baru), `src/components/Navbar.tsx`.

Lane U: `src/app/demo/layout.tsx`, `src/components/demo/QrShare.tsx` (baru),
`src/components/demo-hub/SaveDataToggle.tsx` (baru), `scripts/gen-qr.mjs` (baru), `scripts/size-report.mjs` (baru),
`src/lib/demo/sizes.json` (baru), `public/demo/qr/**` (hasil generate), `src/components/pricing/PaketSimulator.tsx` (baru),
`src/app/paket/page.tsx`, `package.json` (hanya bila perlu menambah `qrcode`).

Lane V: `src/lib/demo/notes.ts` (baru), `src/components/demo-hub/WhyToggle.tsx` (baru),
`src/lib/copy/pairs.ts` (baru), `src/components/CopyToggle.tsx` (baru),
`src/components/demo-hub/BriefChips.tsx` (baru), `src/lib/demo/wa.ts`, `src/app/page.tsx`.

## Ide
T: #1 Cocokkan jangan filter (3 pertanyaan, 3 demo + alasan, jujur "pencocokan kata kunci", jawaban di searchParams) · #4 label "cocok untuk / tidak cocok untuk" di kartu · #10 navigasi per masalah (`/mulai/[kebutuhan]` 4 varian + label navbar).
U: #2 QR "buka di HP sendiri" (QR asli per demo di desktop, `navigator.share` di HP, strip "dibuka di layar 390px") · #7 versi hemat kuota + berat halaman **terukur** (jangan tampilkan angka sebelum diukur; kalau belum bisa diukur dari build, sembunyikan badge, cukup toggle-nya) · #14 simulasi paket (toggle kebutuhan → harga bergerak + rincian + "ini estimasi, bukan penawaran").
V: #3 "Bedah halaman" anotasi keputusan desain (overlay titik, default mati) · #8 copy sebelum/sesudah bahasa warung vs startup (`aria-pressed`) · #15 brief tiga ketukan → pesan WA siap kirim + ekspektasi balasan tertulis di depan tombol.
