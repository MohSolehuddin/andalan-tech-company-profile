# Ringkasan Perubahan: ORD-10V

## Judul
Tiga ide diferensiasi compro: bedah halaman (#3), copy sebelum/sesudah (#8), dan brief tiga ketukan ke WhatsApp (#15).

## File yang Dibuat
1. `src/lib/demo/notes.ts`
   - Tipe `DemoNote` (`x`, `y`, `label`, `why`).
   - `demoNotes` berisi 4 catatan untuk 6 demo unggulan: `restoran`, `klinik`, `toko`, `jasa`, `properti`, `bengkel`.
   - Posisi `x`/`y` memakai persen terhadap tinggi halaman demo.
2. `src/components/demo-hub/WhyToggle.tsx`
   - Tombol mengambang "Kenapa begini?" dengan `aria-pressed`, default mati.
   - Saat aktif, titik oranye 36px muncul di atas halaman demo. Klik titik membuka catatan; Escape atau tombol tutup menutup catatan.
   - Slug dibaca dari pathname (`/demo/<slug>`), bisa juga dipaksa lewat prop `slug`.
   - Overlay memakai portal dan mengukur tinggi dokumen, sehingga tidak mengganggu alur konten demo.
3. `src/lib/copy/pairs.ts`
   - Lima pasang kalimat `before` (bahasa startup) dan `after` (bahasa warung), masing-masing dengan alasan singkat.
4. `src/components/CopyToggle.tsx`
   - Section "Copy sebelum / sesudah" di halaman utama.
   - Tiap baris punya pilihan "Startup" / "Warung" dengan `aria-pressed`; teks berganti tanpa reload.
5. `src/components/demo-hub/BriefChips.tsx`
   - Chip jenis usaha, tujuan, dan kisaran budget; satu field catatan opsional.
   - Draft disimpan otomatis di `localStorage` (`andalan:brief:v1`) dan dipulihkan saat halaman dibuka lagi.
   - Pesan disusun lewat `buildWaMessage()`; halaman asal disertakan sebagai URL dengan `?src=brief`.
   - Ekspektasi balasan tertulis tepat di bawah tombol: "Dibalas maksimal 1 hari kerja, isi: estimasi + 2 pertanyaan lanjutan. Tidak ada follow-up berulang."

## File yang Diubah
1. `src/lib/demo/wa.ts`
   - Menambahkan `WaBrief` dan `buildWaMessage()`; `waLink()` tetap seperti semula.
   - Pesan memuat jenis usaha, tujuan, budget, catatan opsional, dan halaman asal.
2. `src/app/page.tsx`
   - Menambahkan `<CopyToggle />` dan `<BriefChips />` setelah Portfolio, sebelum Contact.

## Catatan Integrasi WhyToggle
Karena `src/app/demo/layout.tsx` bukan berkas lane ini, `WhyToggle` belum dipasang di layout demo. Untuk mengaktifkannya, pasang satu kali di layout demo (pemilik berkas: Lane U):

```tsx
<WhyToggle />
```

Komponen membaca slug dari pathname, jadi tidak perlu prop tambahan.

## Kepatuhan Desain
- Tanpa emoji, ikon sparkle, gradien neon, atau glassmorphism.
- Body text 16px, line-height longgar, lebar baris dibatasi `75ch`, rata kiri.
- Kontras teks memakai minimal WCAG AA; tombol/chip memiliki state hover, focus-visible, disabled, dan status penyimpanan.
- Target sentuh chip dan titik minimal 32px (titik 36px, chip 44px).

## Verifikasi
`npm test` (repo-wide, foreground) — output persis:

```
npm error Missing script: "test"
npm error
npm error To see a list of scripts, run:
npm error   npm run
npm error A complete log of this run can be found in: /home/msytc/.npm/_logs/2026-10-21T00_37_08_978Z-debug-0.log
```

`npx tsc --noEmit` — exit 0, tanpa output.

`npm run lint` — exit 1 karena satu error lama di `src/components/demo/oleh-oleh/OlehContact.tsx` (di luar scope); 10 warning lama juga di luar scope. Tidak ada temuan pada berkas yang diubah/dibuat lane ini.

`npm run build` — exit 0, `✓ Compiled successfully`, 69/69 halaman statis ter-prerender.

Tidak ada commit maupun push ke remote. Tidak ada berkas di luar daftar lane yang disentuh.
