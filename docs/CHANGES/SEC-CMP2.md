# Ringkasan Perubahan: SEC-CMP2

## Judul
Rate Limit Server Action Form Kontak (`sendEmail`)

## Deskripsi
Menambahkan pembatasan laju pengiriman pada server action `sendEmail` agar formulir kontak tidak dapat dipakai untuk membanjiri inbox `hello@andalan.tech` atau merusak reputasi pengiriman domain SMTP. Validasi Zod dan pengecekan `MAIL_TO` tetap dijalankan lebih dulu, lalu rate limit dicek sebelum `transporter.sendMail` dipanggil.

## File yang Diubah
1. `src/actions/sendEmail.ts` — Mengambil header request via `headers()` dari `next/headers`, menghitung key klien dengan `clientKeyFromHeaders`, dan memanggil `checkRateLimit` sebelum pengiriman email. Jika terkena limit, fungsi mengembalikan `{ ok: false, error: "Terlalu banyak pesan. Coba lagi dalam <n> menit." }` tanpa mengirim email.

## File yang Dibuat
1. `src/lib/server/rateLimit.ts` — Helper server-only dengan penyimpanan in-memory `Map<string, number[]>`.
2. `src/lib/server/rateLimit.test.ts` — Pengujian `node:test` untuk batas 5 panggilan, isolasi antar key, dan ekstraksi IP dari header.
3. `docs/CHANGES/SEC-CMP2.md` — Dokumentasi perubahan ini.

## Cara Kerja Rate Limit
- **Batas default**: 5 permintaan per key dalam jendela 10 menit (dapat diubah via opsi `limit` dan `windowMs`).
- **Key**: IP klien dari entri pertama `x-forwarded-for`, fallback ke `x-real-ip`, lalu `"unknown"` bila keduanya tidak ada/kosong.
- **Respons limit**: `retryAfterSec > 0`; server action menampilkan sisa waktu dalam menit (dibulatkan ke atas, minimal 1 menit).
- **Pembersihan**: saat jumlah key melebihi 5000, timestamp kedaluwarsa dibuang dan key kosong dihapus untuk mencegah kebocoran memori.
- **Catatan arsitektur**: penyimpanan bersifat per instance. Di Vercel serverless batas berlaku per instance sehingga berfungsi sebagai rem dasar, bukan proteksi global terdistribusi.

## Hasil Verifikasi
- **`npm test`**: gagal karena repo belum memiliki skrip test.
  ```text
  npm error Missing script: "test"
  npm error
  npm error To see a list of scripts, run:
  npm error   npm run
  npm error A complete log of this run can be found in: /home/msytc/.npm/_logs/2026-10-25T13_22_21_418Z-debug-0.log
  ```
- **Test rate limit**: karena Node 20 tidak menjalankan TypeScript secara native dan repo tidak memiliki test runner, file test dikompilasi dengan `tsc` ke `/tmp` lalu dijalankan dengan `node --test` (tanpa menambah dependency). Hasil: 5 test lulus, 0 gagal.
- **`pnpm build`**: exit 0; kompilasi sukses, TypeScript selesai tanpa error, dan 77/77 halaman berhasil di-generate.
