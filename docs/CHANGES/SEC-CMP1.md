# Ringkasan Perubahan: SEC-CMP1

## Judul
Upgrade Next.js ke 16.4.3 dan Penerapan HTTP Security Headers

## Deskripsi
Menutup temuan audit keamanan pada dependensi `next@16.0.0` (termasuk kerentanan kritis RCE Image Optimization, RCE React flight protocol, dan unauthenticated RCE pada cache) dengan meng-upgrade ke `next@16.4.3` tanpa mengubah versi React (`19.2.0`). Selain itu, mengonfigurasi enforcing HTTP Security Headers pada `next.config.ts` untuk seluruh rute (`source: "/(.*)"`).

## File yang Diubah
1. `package.json` — Memperbarui dependensi `next` dari `16.0.0` ke `16.4.3`. Dependensi `react` dan `react-dom` dipertahankan pada `19.2.0`.
2. `pnpm-lock.yaml` — Memperbarui lockfile sesuai resolusi `next@16.4.3` beserta transitive dependencies terkait.
3. `next.config.ts` — Menambahkan konfigurasi `async headers()` dengan header keamanan enforcing.

## File yang Dibuat
1. `docs/CHANGES/SEC-CMP1.md` — Dokumentasi perubahan ini.

## Daftar Header Keamanan yang Dipasang
- **Strict-Transport-Security**: `max-age=63072000; includeSubDomains; preload`
- **X-Content-Type-Options**: `nosniff`
- **X-Frame-Options**: `DENY`
- **Referrer-Policy**: `strict-origin-when-cross-origin`
- **Permissions-Policy**: `camera=(), microphone=(), geolocation=(), payment=()`
- **Content-Security-Policy**: `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'none'; object-src 'none'; base-uri 'self'` (disertai catatan TODO audit inline script).

## Hasil Verifikasi
- Versi Next.js: `16.0.0` → `16.4.3`.
- Pemeriksaan Tipe: `pnpm exec tsc --noEmit` exit 0 (tanpa error).
- Build Produksi: `pnpm build` exit 0 (77/77 rute ter-compile dan prerender sukses).
- Pengujian Unit: `npm test` menghasilkan `npm error Missing script: "test"` (tidak ada skrip tes terdefinisi di `package.json`).
