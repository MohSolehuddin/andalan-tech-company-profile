# Ringkasan Perubahan: AUD-CP-TEST

## Judul
Konfigurasi Test Runner Bun dan Pengujian Unit Logika Murni (Repo-Wide)

## Masalah
Repo company profile (`andalan-tech-company-profile`) sebelumnya tidak memiliki skrip pengujian (`npm test`) maupun framework/test runner yang terkonfigurasi pada `package.json`, meskipun terdapat 1 file pengujian yatim `src/lib/server/rateLimit.test.ts` yang menggunakan API `node:test`. Logika bisnis murni seperti penetapan paket dan harga (`src/lib/pricing.ts`), alur kerja 14 hari (`src/lib/process.ts`), penanganan keberatan klien (`src/lib/objections.ts`), serta helper demo (`src/lib/demo/match.ts`, `src/lib/demo/wa.ts`, `src/lib/demo/fits.ts`) belum memiliki automated unit test.

## Solusi & Cara Jalan
1. Menambahkan skrip `"test": "bun test"` pada `package.json` tanpa menambah atau mengubah dependency apa pun pada `dependencies` maupun `devDependencies`. Bun v1.4.2 yang telah terpasang di sistem (`$HOME/.bun/bin/bun`) digunakan sebagai test runner native.
2. Mempertahankan implementasi `src/lib/server/rateLimit.test.ts` karena `node:test` dan `node:assert/strict` didukung penuh secara langsung oleh Bun tanpa perlu konversi maupun modifikasi file produksi.
3. Membuat unit test berbasis TypeScript untuk logika murni dengan cakupan kasus umum (happy path) dan kasus batas (boundary) seperti input kosong, nilai ekstrem/negatif/desimal, ID tidak valid, pemotongan kuota, dan tie-breaking:
   - `src/lib/pricing.test.ts`: pengujian `formatIDR` (nilai standar, 0, negatif, pecahan desimal), `tierById` (id valid, id kosong/salah), `tierBadgeClass` (semua tier & fallback default), serta integritas data `PACKAGE_TIERS` dan `ADDONS`.
   - `src/lib/process.test.ts`: pengujian urutan 7 langkah `PROCESS_TIMELINE`, keunikan format slug, validasi batas langkah awal (`brief`) dan akhir (`launch`), serta kelengkapan rincian tugas teknis dan tugas klien.
   - `src/lib/objections.test.ts`: pengujian kelengkapan kolom `OBJECTIONS`, keunikan ID slug, batas kebijakan penolakan jujur (`isHonestRefusal`), serta validasi tanda tanya pada pertanyaan dan action tip.
   - `src/lib/demo/match.test.ts`: pengujian algoritma pencocokan `matchDemos`, batas input preferensi kosong/parsial, batas id opsi tidak valid, batas daftar demo kosong, pembatasan kuota maksimal 3 demo, tie-breaking alfabetis slug saat skor sama, serta integritas opsi `STEP_*`.
   - `src/lib/demo/wa.test.ts`: pengujian pembentukan tautan `waLink` dan URI encoding, batas string kosong dan karakter khusus, serta pembentukan `buildWaMessage` dengan fallback `"Belum dipilih"` pada input kosong atau spasi.
   - `src/lib/demo/fits.test.ts`: pengujian `getDemoFit` untuk demo terdaftar, batas fallback ke highlights untuk slug yang belum dipetakan, dan fallback teks umum bila highlights kosong.
4. Kode produksi tidak diubah sama sekali (`src/lib/pricing.ts`, `src/lib/process.ts`, `src/lib/objections.ts`, `src/lib/demo/*`, `src/lib/server/rateLimit.ts` tetap utuh).
5. Pengujian murni tanpa ketergantungan DOM/browser (tanpa komponen React/DOM).

## File yang Diubah
1. `package.json` — Menambahkan skrip `"test": "bun test"`.

## File yang Dibuat
1. `src/lib/pricing.test.ts` — Unit test logika penetapan harga dan tier.
2. `src/lib/process.test.ts` — Unit test integritas linimasa proses kerja 14 hari.
3. `src/lib/objections.test.ts` — Unit test daftar keberatan klien dan kebijakan penolakan jujur.
4. `src/lib/demo/match.test.ts` — Unit test algoritma matcher rekomendasi demo.
5. `src/lib/demo/wa.test.ts` — Unit test helper generator tautan dan pesan WhatsApp.
6. `src/lib/demo/fits.test.ts` — Unit test penentu kecocokan (good vs notFor) demo.
7. `docs/CHANGES/AUD-CP-TEST.md` — Dokumentasi perubahan audit ini.

## Bukti Verifikasi

### 1. `PATH=$HOME/.bun/bin:$PATH bun test` (atau `npm test`)
```text
$ npm test

> andalan-tech-company-profile@0.1.0 test
> bun test

bun test v1.4.2 (744846f84)

src/lib/process.test.ts:
✓ PROCESS_TIMELINE memuat 7 tahapan kerja yang berurutan dari 1 sampai 7 [2.35ms]
✓ PROCESS_TIMELINE memiliki slug unik dan format yang valid [0.27ms]
✓ kasus batas: tahap awal adalah brief dan tahap akhir adalah peluncuran di hari 13-14 [0.07ms]
✓ setiap tahap memiliki rincian tugas teknis dan tugas klien yang tidak kosong [0.24ms]

src/lib/objections.test.ts:
✓ OBJECTIONS memuat daftar tanya jawab dengan kolom wajib yang terisi [0.13ms]
✓ setiap id objection bersifat unik dan berbentuk format slug [0.10ms]
✓ kasus batas: verifikasi kebijakan penolakan jujur (isHonestRefusal) [0.08ms]
✓ pertanyaan diakhiri tanda tanya dan actionTip terisi bila didefinisikan [0.12ms]

src/lib/pricing.test.ts:
✓ formatIDR memformat nilai mata uang rupiah standar [3.12ms]
✓ formatIDR kasus batas: nilai nol, negatif, desimal, dan nilai besar [0.32ms]
✓ tierById mengembalikan data paket valid berdasarkan id [0.15ms]
✓ tierById kasus batas: id kosong atau tidak dikenal mengembalikan undefined [0.05ms]
✓ tierBadgeClass mengembalikan class badge untuk tiap tier dan fallback [0.08ms]
✓ integritas data PACKAGE_TIERS dan ADDONS [0.10ms]

src/lib/demo/fits.test.ts:
✓ getDemoFit mengembalikan daftar kecocokan untuk demo terdaftar [0.14ms]
✓ getDemoFit kasus batas: fallback ke highlights untuk slug yang tidak terdaftar [0.11ms]
✓ getDemoFit kasus batas: fallback umum saat highlights kosong untuk slug tidak terdaftar [0.15ms]

src/lib/demo/wa.test.ts:
✓ waLink menghasilkan format tautan WhatsApp yang valid [0.06ms]
✓ waLink kasus batas: string kosong dan karakter khusus [0.06ms]
✓ buildWaMessage menyusun teks ringkasan brief terisi [0.12ms]
✓ buildWaMessage kasus batas: argumen kosong dan spasi saja [0.08ms]

src/lib/demo/match.test.ts:
✓ matchDemos mencocokkan demo kuliner dengan skor tertinggi dan alasan relevan [0.53ms]
✓ matchDemos kasus batas: preferensi kosong mengembalikan array kosong [0.14ms]
✓ matchDemos kasus batas: id opsi tidak valid mengembalikan array kosong [0.05ms]
✓ matchDemos kasus batas: daftar demo kosong mengembalikan array kosong [0.05ms]
✓ matchDemos membatasi hasil maksimal 3 item teratas [0.13ms]
✓ matchDemos melakukan tie-breaking berdasarkan slug alfabetis saat skor sama [0.46ms]
✓ opsi pencocokan STEP_* memuat data dan kata kunci yang terdefinisi [0.11ms]

src/lib/server/rateLimit.test.ts:
✓ mengizinkan 5 panggilan lalu menolak panggilan ke-6 [0.25ms]
✓ key berbeda tidak saling memengaruhi [0.08ms]
✓ clientKeyFromHeaders menangani header kosong [0.09ms]
✓ clientKeyFromHeaders mengambil IP pertama dari x-forwarded-for [0.07ms]
✓ clientKeyFromHeaders memakai x-real-ip sebagai fallback [0.06ms]

 33 pass
 0 fail
Ran 33 tests across 7 files. [39.00ms]
```

### 2. `pnpm build`
```text
$ next build
▲ Next.js 16.4.3 (Turbopack)
✓ Running next.config.ts took 120ms

  Creating an optimized production build ...
✓ Compiled successfully in 2.4s
  Finished TypeScript in 5.8s    ✓ Finished TypeScript in 5.8s 
  Collecting page data using 7 workers in 2.4s    ✓ Collecting page data using 7 workers in 2.4s 
✓ Generating static pages using 7 workers (77/77) in 3.7s
  Finalizing page optimization in 40ms    ✓ Finalizing page optimization in 40ms 

Route (app)
...
✓ 77/77 static pages generated successfully. Exit code: 0.
```
