# Ringkasan Perubahan ORD-11W — 3 Halaman Baru Compro Andalan Tech

**Lane**: W  
**Ide yang Diimplementasikan**:
1. **Ide #5**: Catatan produksi sebelum→sesudah (`/catatan-produksi`)
2. **Ide #11**: Timeline 14 hari yang dapat dipantau (`/proses`)
3. **Ide #12**: Bukti sosial berupa keberatan nyata (`/tanya-jawab`)

---

## 1. Rincian Perubahan File

### a. `src/lib/demo/production-notes.ts` (Baru)
- Menyediakan tipe data terstruktur `ProductionNote` dan `MockupDetails`.
- Berisi 4 entri catatan produksi prototipe demo internal Andalan Tech:
  1. `warung`: Mengganti foto stok porselen studio mahal berukuran 2,8 MB menjadi tipografi tebal, blok warna hangat, dan harga menu transparan (84 KB).
  2. `bengkel`: Menghilangkan birokrasi formulir 8 kolom yang membuat pengunjung batal pesan, digantikan 1 tombol darurat WhatsApp mengambang dan tabel tarif jasa pasti.
  3. `klinik`: Menghapus video latar 12 MB yang memperlambat akses pasien darurat, memindahkan jadwal dokter jaga hari ini langsung ke layar pertama (above the fold).
  4. `laundry`: Mengganti kalkulator estimasi kilogram interaktif yang tidak realistis dengan daftar tarif per kilo flat dan jaminan timbang langsung di tempat saat penjemputan.
- Setiap entri memuat label jujur demo internal, alasan perubahan, dan konsekuensi/trade-off nyata.

### b. `src/components/production/ComparisonSlider.tsx` (Baru)
- Komponen interaktif slider pembanding menggunakan kombinasi CSS `clip-path: inset(0 calc(100% - pos%) 0 0)` dan native `<input type="range">`.
- Aksesibilitas penuh: mendukung navigasi keyboard, sentuhan ponsel, dan tombol prasetel cepat ("Hanya Sebelum (v1)", "Bandingkan (50:50)", "Hanya Sesudah (v2)").
- Menampilkan visual mockup kontras antara kedua versi (kecepatan muat, copy jujur vs buzzword, struktur informasi).

### c. `src/app/catatan-produksi/page.tsx` (Baru)
- Halaman rute publik `/catatan-produksi`.
- Dilengkapi metadata SEO, navigasi atas sticky dengan tombol kembali ke beranda, banner transparansi demo internal, daftar slider komparasi, serta kartu prinsip produksi Andalan Tech.

### d. `src/lib/process.ts` (Baru)
- Menyediakan struktur data `ProcessStep` untuk 7 tahapan pengerjaan 14 hari kerja:
  1. `brief` (Hari 1–2): Brief & pemetaan kebutuhan esensial.
  2. `kontrak` (Hari 3): Kontrak kerja tertulis & pembayaran DP 50%.
  3. `desain` (Hari 4–5): Penyusunan tata letak & hierarki baca ponsel.
  4. `konten` (Hari 6–7): Penulisan copywriting ramah pembeli & optimasi foto ringan.
  5. `build` (Hari 8–10): Coding Next.js bersih bebas plugin rentan & optimasi SEO.
  6. `cek-di-hp` (Hari 11–12): Pengujian nyata di smartphone klien & revisi minor serentak.
  7. `launch` (Hari 13–14): Setup domain atas nama klien, HTTPS SSL, Google Search Console, dan serah terima.
- Rincian jelas memisahkan tanggung jawab Andalan Tech dan bahan yang perlu disiapkan oleh klien. Tanpa indikator progres palsu.

### e. `src/app/proses/page.tsx` (Baru)
- Halaman rute publik `/proses`.
- Menggunakan elemen HTML native `<details>` dan `<summary>` per tahapan sehingga interaktif, ringan, dan ramah aksesibilitas tanpa ketergantungan JavaScript pihak ketiga.
- Dilengkapi kartu komitmen tanpa retorika (pelunasan di akhir, satu PIC WhatsApp langsung, dan garansi pendampingan 30 hari).

### f. `src/lib/objections.ts` (Baru)
- Berisi 8 butir keberatan dan pertanyaan nyata (`OBJECTIONS`):
  1. Media sosial vs website resmi.
  2. Kemudahan kelola tanpa staf IT teknis (gaptek).
  3. Jaminan jika hasil awal tidak cocok (garansi pengembalian DP 50%).
  4. **Jawaban jujur menolak menjual**: menolak proyek klon marketplace raksasa beranggaran minim, menolak janji spam ranking 1 Google instan, dan menolak bisnis yang belum memiliki produk jelas.
  5. Kepastian tidak adanya biaya siluman atau kenaikan sepihak di tahun berikutnya.
  6. Alasan tidak menggunakan website builder gratisan atau WordPress dengan puluhan plugin rentan.
  7. Jaminan kepemilikan aset domain dan kode sumber 100% atas nama klien.
  8. Fleksibilitas revisi dan bantuan pembaruan informasi selama garansi 30 hari.

### g. `src/app/tanya-jawab/page.tsx` (Baru)
- Halaman rute publik `/tanya-jawab`.
- Accordion native `<details>` berbasis 8 keberatan nyata dengan penekanan visual khusus pada butir penolakan menjual (`isHonestRefusal`).
- Menghadirkan saran praktis konkret di tiap jawaban untuk membantu pertimbangan calon klien.

---

## 2. Verifikasi Kualitas & Desain

- **Desain & Tipografi**: Mengikuti panduan `human-grade-web-design`, skema warna brand navy (`#0A1C4D`) dan aksen oranye (`#F58220` / `#A8530F`), sudut lengkung 12px (`rounded-xl`), tipografi terbaca jelas dengan kontras WCAG AA, dan bebas dari emoji.
- **Verifikasi TypeScript**: `npx tsc --noEmit` berhasil exit code 0 tanpa error tipe data.
