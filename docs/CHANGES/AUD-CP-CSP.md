# AUD-CP-CSP — Hapus `'unsafe-eval'` dari CSP

## Masalah

`next.config.ts` memasang CSP dengan `script-src 'self' 'unsafe-inline' 'unsafe-eval'` dan
komentar `// TODO: ketatkan setelah audit inline script`. `'unsafe-eval'` membolehkan
`eval()`/`new Function()` dari skrip mana pun yang lolos — memperbesar dampak XSS.

## Perubahan

- `script-src` → `'self' 'unsafe-inline'` (tanpa `unsafe-eval`).
- `'unsafe-inline'` **dipertahankan** dengan alasan tertulis di komentar config: inline
  bootstrap script Next dan style Tailwind belum memakai nonce/hash. Menghapusnya tanpa
  nonce akan mematikan hidrasi.
- Header keamanan lain tidak diubah (HSTS, XFO DENY, nosniff, Referrer-Policy, Permissions-Policy).
- Tidak ada kode aplikasi yang berubah.

## Bukti

```
$ grep -rnE "\beval\(|new Function\(" src | wc -l
0
$ grep -rlE "\beval\(|new Function\(" .next/static | wc -l
0
$ curl -sI http://127.0.0.1:3129/ | grep -i content-security-policy
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https:;
frame-ancestors 'none'; object-src 'none'; base-uri 'self'
$ curl -o /dev/null -w '%{http_code}' http://127.0.0.1:3129/{/,/demo,/paket}
200 200 200        # SSR tetap render (/demo memuat hub)
```

Catatan verifikasi: server lama dari percobaan sebelumnya masih memegang port 3129 (proses
`next-server` tidak cocok pola `pkill "next start"`), sehingga curl pertama masih membaca header
lama. Setelah proses itu dimatikan dan server dijalankan ulang dari build baru, header bersih.

## Sisa (tidak dikerjakan)

- `'unsafe-inline'` → butuh nonce per-request lewat middleware + hash untuk style Tailwind.
  Itu perubahan desain, bukan tambal; perlu task sendiri dan uji hidrasi di browser.
