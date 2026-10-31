# Ringkasan Perubahan: AUD-CP-LINT

## Judul
Bersihkan Error/Warning ESLint dan Higiene Dependency

## Deskripsi
Memperbaiki 1 error dan 10 warning `pnpm lint` tanpa mengubah desain maupun teks komponen.

### 1. Perbaikan Error
- `src/components/demo/oleh-oleh/OlehContact.tsx`: tautan `<a href="/">` diganti `<Link href="/">` dari `next/link` (import ditambahkan).

### 2. Perbaikan Warning Import Tak Terpakai
Dihapus dari baris import setelah dipastikan tidak dipakai di JSX:
- `src/components/demo/bengkel/BengkelHero.tsx`: `waLink`
- `src/components/demo/kontraktor/KontraktorHero.tsx`: `ShieldCheck`
- `src/components/demo/kontraktor/KontraktorProjects.tsx`: `Briefcase`
- `src/components/demo/kontraktor/KontraktorRAB.tsx`: `ShieldAlert`, `MessageCircle`
- `src/components/demo/kursus-it/KursusCertificates.tsx`: `CheckCircle`
- `src/components/demo/kursus-it/KursusContact.tsx`: `Phone`
- `src/components/demo/motor/MotorFinancing.tsx`: `Banknote`
- `src/components/demo/perikanan/PerikananProducts.tsx`: `ShoppingBag`
- `src/components/demo/properti/PropertiListings.tsx`: `Compass`

### 3. Higiene Dependency
- `next-themes` dihapus dari `dependencies` karena tidak dipakai di `src/`, `scripts/`, maupun konfigurasi.
- `qrcode` (`^1.5.4`, versi tetap) dipindahkan dari `dependencies` ke `devDependencies` karena hanya dipakai `scripts/gen-qr.mjs`.
- `pnpm-lock.yaml` diperbarui via `pnpm install --lockfile-only`; entri `next-themes` hilang dan `qrcode` tercatat sebagai devDependency.

## File yang Diubah
1. `package.json`
2. `pnpm-lock.yaml`
3. 10 komponen demo pada daftar di atas
4. `docs/CHANGES/AUD-CP-LINT.md` (dokumen ini)

## Verifikasi
- `pnpm lint` → exit 0, tanpa error/warning (hanya info `baseline-browser-mapping`).
- `pnpm build` → exit 0, `✓ Compiled successfully`, 77/77 halaman statis dihasilkan.
- `npm test` → `33 pass`, `0 fail`, 7 file test.
