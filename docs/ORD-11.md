# ORD-11 — Batch 8 gelombang 2 (6 ide diferensiasi compro)

Repo `andalan-tech-company-profile`, branch `feat/portfolio-demos`. Lanjutan ORD-10.

## Kaidah
- Bahasa Indonesia, tanpa emoji. Tanpa dependency baru.
- Verifikasi: `npx tsc --noEmit` wajib exit 0. Jangan commit/push, jangan deploy.
- Jangan sentuh `src/app/demo/layout.tsx`, `src/app/page.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx` kecuali yang ditugaskan.

## Lane W (ide #5, #11, #12) — semua halaman BARU, tanpa menyentuh halaman lama
- #5 Catatan produksi sebelum→sesudah: rute `/catatan-produksi`, slider bandingkan (input range + clip-path), data `src/lib/demo/production-notes.ts`, minimum 3 entri jujur (mis. "versi 1 pakai foto stok → versi 2 blok warna flat karena pemilik tidak punya foto bagus"), label jelas ini demo internal Andalan Tech.
- #11 Timeline 14 hari: rute `/proses`, `<details>` native per langkah (brief, kontrak, desain, konten, build, cek di HP, launch) berisi durasi + pekerjaan Andalan Tech + yang harus disiapkan klien. Data `src/lib/process.ts`. Jangan bikin progres palsu.
- #12 Bukti sosial berupa keberatan: rute `/tanya-jawab`, accordion 8 pertanyaan nyata ("Sudah punya Instagram, kenapa perlu website?", "Saya gaptek, bisa kelola sendiri?", "Kalau tidak puas?"), termasuk satu jawaban yang jujur menolak menjual. Data `src/lib/objections.ts`.
- File: `src/app/catatan-produksi/page.tsx`, `src/app/proses/page.tsx`, `src/app/tanya-jawab/page.tsx`, `src/components/production/**` (baru), `src/lib/demo/production-notes.ts`, `src/lib/process.ts`, `src/lib/objections.ts`, `docs/ORD-11W.md`.

## Lane X (ide #6, #9, #13)
- #6 Mode "Coba sebagai pelanggan": `DemoSandboxProvider` + `useDemoMode()` di `src/app/demo/layout.tsx`, switch menyembunyikan CTA agency, banner "Mode latihan — tidak ada data yang dikirim", form demo menampilkan state sukses dengan kode dummy. Satukan CTA ke `WaButton` (`src/components/WaButton.tsx` baru) dan pakai di layout demo.
- #9 "Yang tidak kami kerjakan": section statis di `src/app/page.tsx` setelah Portfolio, sebelum Pricing (halaman ini milik lane X).
- #13 "Bukti yang bisa Anda periksa sendiri": rute `/bukti` — harga publik (ambil dari pricing.ts), garansi revisi 30 hari, domain & hosting atas nama klien, tombol lihat ukuran halaman (pakai `sizes.json` bila ada; sembunyikan bila kosong). Jangan tampilkan janji yang belum jadi kebijakan; tulis jelas "contoh kontrak menyusul" bila PDF belum ada.
- File: `src/app/demo/layout.tsx`, `src/app/page.tsx`, `src/app/bukti/page.tsx`, `src/components/WaButton.tsx`, `src/components/demo/DemoSandboxProvider.tsx`, `src/components/demo/DemoModeBanner.tsx`, `src/components/NotWorkingOn.tsx`, `docs/ORD-11X.md`.
