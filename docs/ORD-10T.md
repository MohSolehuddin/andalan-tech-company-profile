# Ringkasan Perubahan ORD-10T — 3 Ide Diferensiasi Compro

**Lane**: T  
**Ide yang Diimplementasikan**:
1. **Ide #1**: DemoMatcher (Cocokkan, jangan filter)
2. **Ide #4**: Label "Cocok untuk" dan "Sebaiknya tidak untuk"
3. **Ide #10**: Navigasi Berdasarkan Masalah (`/mulai/[kebutuhan]`)

---

## 1. Perubahan File

### a. `src/lib/demo/types.ts`
- Menambahkan tipe antarmuka `DemoFit`:
  ```ts
  export interface DemoFit {
    good: string[];
    notFor: string[];
  }
  ```
- Menambahkan field opsional `fit?: DemoFit` pada `DemoItem`.

### b. `src/lib/demo/fits.ts` (Baru)
- Menyediakan data spesifik "Cocok untuk" dan "Sebaiknya tidak untuk" (maksimal 2 poin per bagian) untuk 12 demo populer:
  1. `warung`
  2. `bakso`
  3. `laundry`
  4. `kafe`
  5. `bengkel`
  6. `salon`
  7. `klinik`
  8. `toko`
  9. `katering`
  10. `barbershop`
  11. `apotek`
  12. `properti`
- Fungsi `getDemoFit(demo: DemoItem): DemoFit` dengan mekanisme fallback terstruktur ke `demo.highlights.slice(0, 2)` jika demo belum terdaftar spesifik.

### c. `src/lib/demo/match.ts` (Baru)
- Fungsi murni `matchDemos(items: DemoItem[], answers: MatchAnswers): MatchResult[]` untuk mencocokkan kata kunci berdasarkan:
  - Langkah 1 (`usaha`): Jenis usaha (`kuliner`, `jasa`, `toko`, `kesehatan`, `properti`, `pendidikan`).
  - Langkah 2 (`butuh`): Kebutuhan utama (`pesanan-wa`, `booking`, `katalog`, `profil-lokasi`).
  - Langkah 3 (`tempat`): Model operasional (`toko-fisik`, `home-service`, `online-saja`).
- Menghasilkan 3 demo terbaik dengan skor kata kunci tertinggi dan satu kalimat alasan alami per demo (contoh: *"Cocok karena kamu jual makanan atau kuliner dan butuh pesanan langsung masuk via WhatsApp untuk mendatangkan pelanggan ke lokasi fisik."*).
- Menghindari klaim AI: Secara eksplisit dinyatakan *"Pencocokan berdasarkan kata kunci, bukan AI."*

### d. `src/components/demo-hub/DemoMatcher.tsx` (Baru)
- Client component dengan navigasi 3 langkah tombol interaktif.
- Menyimpan dan menyinkronkan status jawaban ke `searchParams` (`usaha`, `butuh`, `tempat`) sehingga hasil pencocokan dapat dibagikan langsung melalui link URL.
- Menampilkan 3 kartu demo rekomendasi lengkap dengan preview, paket, tier harga, kalimat alasan, dan poin kecocokan.
- Tombol reset pilihan dan tombol salin tautan pilihan.

### e. `src/components/demo-hub/DemoHubList.tsx`
- Menampilkan blok informasi `fit` ("Cocok untuk:" dan "Sebaiknya tidak untuk:") pada setiap kartu katalog demo dengan layout ergonomis sesuai prinsip `human-grade-web-design`.

### f. `src/app/demo/page.tsx`
- Memasang komponen `DemoMatcher` (dibungkus dalam `<Suspense>`) tepat di atas grid katalog demo, sementara grid `DemoHubList` tetap utuh di bawahnya.

### g. `src/app/mulai/[kebutuhan]/page.tsx` (Baru)
- Halaman dinamis dengan `generateStaticParams` untuk 4 nilai kebutuhan:
  1. `jualan-online`: Fokus katalog produk dan pesanan WhatsApp tanpa potongan komisi.
  2. `terima-booking`: Fokus reservasi jadwal otomatis untuk klinik, salon, bengkel, atau rental.
  3. `muncul-di-google`: Fokus website profil resmi agar bisnis mudah ditemukan di Google Maps & Search.
  4. `belum-tahu`: Panduan pemetaan awal bagi UMKM yang belum mengetahui fitur yang diperlukan.
- Dilengkapi metadata dinamis per halaman, filter demo relevan, rekomendasi kartu paket dari `PACKAGE_TIERS`, switcher navigasi antar-kebutuhan, dan tombol konsultasi WhatsApp berkonteks.

### h. `src/components/Navbar.tsx`
- Desktop: Menambahkan dropdown menu *"Mulai Sesuai Kebutuhan"* yang memuat 4 tautan bahasa masalah tersebut.
- Mobile: Menambahkan segmen *"Mulai Sesuai Kebutuhan"* di dalam drawer menu.
- Mempertahankan seluruh tautan lama (Beranda, Demo, Paket, Kontak, Konsultasi Gratis) tanpa merusak navigasi yang sudah ada.

---

## 2. Verifikasi Teknis

- **TypeScript compilation**: `npx tsc --noEmit` -> Exit 0.
- **Next.js Production Build**: `npm run build` -> Berhasil meng-generate 73 halaman statis (termasuk 4 rute `/mulai/[kebutuhan]`).
- **NPM Test**: `npm test` -> `npm error Missing script: "test"` (package.json tidak memiliki test script).
- **ESLint**: `npm run lint` -> Tidak ada error pada file-file lane T.
