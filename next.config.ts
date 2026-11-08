import type { NextConfig } from "next";

// Catatan CSP: 'unsafe-eval' sengaja DIHAPUS (audit AUD-CP-CSP) — Next 16 produksi
// tidak membutuhkannya. 'unsafe-inline' dipertahankan karena inline bootstrap script
// Next dan style Tailwind belum memakai nonce/hash.
const cspHeader =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'none'; object-src 'none'; base-uri 'self'";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: cspHeader,
  },
];

const nextConfig: NextConfig = {
  // Deploy VPS pribadi (2 GB): pakai standalone supaya tidak perlu `next start`
  // dengan seluruh node_modules. Hasil build: .next/standalone/server.js
  output: "standalone",
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

