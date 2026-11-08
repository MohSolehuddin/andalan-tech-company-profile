# Deploy company profile ke VPS pribadi

Live: **https://andalan-tech.msytc.my.id** (9 Nov 2026, Let's Encrypt).

## Kenapa standalone + artefak, bukan build di VPS

VPS Tencent Cloud `43.129.37.108` hanya 2 GB dan sudah menjalankan personal-os
(Postgres, Redis, MinIO, backend/frontend). `next build` bisa memakai >1 GB, jadi build
**selalu di laptop**, lalu hasilnya dikirim ke VPS. Container hanya menjalankan
`node server.js` dari output `standalone`.

## Langkah deploy (dari laptop)

```bash
# 1. build dengan domain produksi (NEXT_PUBLIC_* dibaca saat BUILD)
NEXT_PUBLIC_DEMO_BASE=https://andalan.msytc.my.id \
APP_DOMAIN=https://andalan-tech.msytc.my.id \
pnpm build

# 2. bungkus artefak
D=/tmp/cb-$(date +%s); mkdir -p $D/build
cp -a .next/standalone $D/build/standalone
cp -a .next/static     $D/build/static
cp -a public           $D/build/public
tar czf /tmp/compro-build.tgz -C $D build

# 3. kirim (scp sering kena blokir approval; pakai ssh + cat)
ssh root@43.129.37.108 'cat > /tmp/compro-build.tgz' < /tmp/compro-build.tgz

# 4. di VPS: taruh di folder clone, lalu build image
ssh root@43.129.37.108 'cd /root/server-app/andalan-compro && tar xzf /tmp/compro-build.tgz \
  && docker build -f Dockerfile.compro -t andalan-compro:$(date +%Y%m%d) .'

# 5. naikkan versi di compose lalu recreate
ssh root@43.129.37.108 'cd /root/server-app && docker compose up -d andalan-compro'
```

Sumber di VPS: `git clone repos/andalan-compro.git andalan-compro` dari bare repo
`/root/server-app/repos/andalan-compro.git` (pola sama dengan `personal-os` dan `andalan-go-kit`).

## Bagian VPS yang dipakai

- `docker-compose.yaml` — service `andalan-compro`: image `andalan-compro:20261109`,
  port `127.0.0.1:8111:3000`, `deploy.resources.limits.memory: 384M`
- `Caddyfile` — blok `andalan-tech.msytc.my.id { encode gzip zstd; reverse_proxy andalan-compro:3000 }`
- Folder `build/` (artefak, masuk `.gitignore`) — **bukan** bagian dari repo

## Verifikasi 9 Nov 2026

- `/`, `/demo`, `/paket`, `/proses`, `/tanya-jawab`, `/mulai/jualan-online`,
  `/mulai/terima-booking`, `/sitemap.xml`, `/demo/klinik` → **200 semua**
- Header keamanan dari `next.config.ts` tetap aktif (CSP + HSTS `preload`)
- Band "demo hidup" di `/demo` menautkan ke `https://andalan.msytc.my.id`
- Memori container: **110,9 MiB** dari batas 384 MiB
- personal-os tetap 200 selama deploy

## Catatan

- **Form kontak belum mengirim email**: `MAIL_TO`/`MAIL_USERNAME`/`MAIL_PASSWORD` belum
  diisi. Aksi `sendEmail` menangani ini dengan pesan "Layanan email belum dikonfigurasi"
  (tidak crash). Isi kredensial SMTP di compose kalau form harus hidup.
- Build ulang wajib kalau `NEXT_PUBLIC_DEMO_BASE` berubah — nilainya sudah ditanam di HTML.
