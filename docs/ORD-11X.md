# Ringkasan Perubahan: ORD-11X

## Judul
Mode coba sebagai pelanggan (#6), section "yang tidak kami kerjakan" (#9), dan halaman bukti (#13).

## Deskripsi
1. **#6 Mode coba sebagai pelanggan**
   - `DemoSandboxProvider` menyimpan status mode latihan dan menyediakan `useDemoMode()`.
   - `DemoModeBanner` menampilkan switch "Mode coba sebagai pelanggan" di seluruh layout demo.
   - Saat mode aktif, banner "Mode latihan — tidak ada data yang dikirim" muncul, CTA harga/WhatsApp di band bawah disembunyikan, dan pengiriman formulir demo dicegat tanpa memanggil backend atau WhatsApp.
   - Formulir yang dikirim menampilkan dialog sukses dengan kode dummy berformat `ORD-LATIHAN-XXXX`.
   - `WaButton` menjadi komponen CTA WhatsApp yang otomatis hilang saat mode latihan aktif. Tampilan demo saat mode mati tetap sama.

2. **#9 Yang tidak kami kerjakan**
   - Section statis `NotWorkingOn` dipasang di beranda setelah Portfolio dan sebelum Pricing.
   - Memuat empat batasan eksplisit: tidak membuat tiruan Tokopedia, tidak menjanjikan peringkat 1 Google dalam seminggu, tidak mulai tanpa konten klien, dan tidak menerima DP tanpa kontrak.

3. **#13 Bukti yang bisa diperiksa**
   - Rute baru `/bukti` menampilkan harga publik dari `src/lib/pricing.ts`, garansi revisi 30 hari, domain & hosting atas nama klien, dan kontrak sebelum pembayaran.
   - Ukuran halaman `/demo` diambil dari `src/lib/demo/sizes.json`; section ukuran disembunyikan bila angka tidak tersedia.
   - Contoh kontrak PDF tidak ditampilkan karena dokumennya belum ada. Halaman menuliskan "Contoh kontrak menyusul" tanpa tautan unduhan palsu.

## File yang Dibuat
1. `src/components/demo/DemoSandboxProvider.tsx`
2. `src/components/demo/DemoModeBanner.tsx`
3. `src/components/WaButton.tsx`
4. `src/components/NotWorkingOn.tsx`
5. `src/app/bukti/page.tsx`
6. `docs/ORD-11X.md`

## File yang Diubah
1. `src/app/demo/layout.tsx` — provider, switch/banner mode latihan, dan band CTA berbasis `WaButton`.
2. `src/app/page.tsx` — menambahkan `NotWorkingOn` setelah Portfolio dan sebelum Pricing.

## Verifikasi
- `npx tsc --noEmit` — exit 0, tanpa output.
- `npm test` — `npm error Missing script: "test"` (script test belum ada di repo).
- `npm run build` — berhasil, 74/74 halaman statis dibuat, termasuk rute `/bukti`.
- `npx eslint` pada semua file yang diubah/dibuat — tanpa error.
