import assert from "node:assert/strict";
import { test } from "node:test";
import {
  matchDemos,
  STEP_BUTUH_OPTIONS,
  STEP_TEMPAT_OPTIONS,
  STEP_USAHA_OPTIONS,
} from "./match";
import type { DemoItem } from "./types";

const mockDemos: DemoItem[] = [
  {
    slug: "bakso",
    name: "Bakso & Mie Ayam",
    category: "Kuliner & F&B",
    package: "starter",
    niche: "Kuliner Bakso",
    tagline: "Bakso kuah gurih",
    description: "Warung bakso dan mie ayam enak di lokasi strategis",
    emoji: "🍜",
    accentBg: "from-amber-500",
    accentText: "text-amber-500",
    ring: "ring-amber-500",
    highlights: ["Terima pesanan via WhatsApp", "Daftar menu & varian lengkap"],
  },
  {
    slug: "laundry",
    name: "Laundry Kilat",
    category: "Jasa & Profesional",
    package: "bisnis",
    niche: "Jasa Cuci",
    tagline: "Cucian bersih wangi",
    description: "Layanan cuci antar jemput kiloan",
    emoji: "🧺",
    accentBg: "from-blue-500",
    accentText: "text-blue-500",
    ring: "ring-blue-500",
    highlights: ["Booking antar jemput", "Tarif kiloan transparan"],
  },
  {
    slug: "toko-kelontong",
    name: "Toko Kelontong",
    category: "Retail & Toko",
    package: "starter",
    niche: "Retail Sembako",
    tagline: "Kebutuhan harian lengkap",
    description: "Belanja sembako dan produk rumah tangga",
    emoji: "🏪",
    accentBg: "from-green-500",
    accentText: "text-green-500",
    ring: "ring-green-500",
    highlights: ["Katalog sembako", "Lokasi toko fisik"],
  },
  {
    slug: "ayam-goreng",
    name: "Ayam Goreng Sambal",
    category: "Kuliner & F&B",
    package: "starter",
    niche: "Kuliner Ayam",
    tagline: "Ayam renyah pedas",
    description: "Warung kuliner ayam goreng pesanan online",
    emoji: "🍗",
    accentBg: "from-red-500",
    accentText: "text-red-500",
    ring: "ring-red-500",
    highlights: ["Pesan via WhatsApp delivery", "Paket hemat keluarga"],
  },
];

test("matchDemos mencocokkan demo kuliner dengan skor tertinggi dan alasan relevan", () => {
  const results = matchDemos(mockDemos, {
    usaha: "kuliner",
    butuh: "pesanan-wa",
    tempat: "toko-fisik",
  });

  assert.ok(results.length > 0);
  assert.equal(results[0].demo.category, "Kuliner & F&B");
  assert.ok(results[0].score > 0);
  assert.ok(results[0].reason.includes("Cocok karena"));
  assert.ok(results[0].reason.includes("kamu jual makanan atau kuliner"));
});

test("matchDemos kasus batas: preferensi kosong mengembalikan array kosong", () => {
  assert.deepEqual(matchDemos(mockDemos, {}), []);
  assert.deepEqual(matchDemos(mockDemos, { usaha: "kuliner" }), []);
  assert.deepEqual(
    matchDemos(mockDemos, { usaha: "kuliner", butuh: "pesanan-wa" }),
    []
  );
});

test("matchDemos kasus batas: id opsi tidak valid mengembalikan array kosong", () => {
  const results = matchDemos(mockDemos, {
    usaha: "non-existent",
    butuh: "pesanan-wa",
    tempat: "toko-fisik",
  });
  assert.deepEqual(results, []);
});

test("matchDemos kasus batas: daftar demo kosong mengembalikan array kosong", () => {
  const results = matchDemos([], {
    usaha: "kuliner",
    butuh: "pesanan-wa",
    tempat: "toko-fisik",
  });
  assert.deepEqual(results, []);
});

test("matchDemos membatasi hasil maksimal 3 item teratas", () => {
  const results = matchDemos(mockDemos, {
    usaha: "kuliner",
    butuh: "pesanan-wa",
    tempat: "toko-fisik",
  });
  assert.ok(results.length <= 3);
});

test("matchDemos melakukan tie-breaking berdasarkan slug alfabetis saat skor sama", () => {
  const tieDemos: DemoItem[] = [
    {
      slug: "z-demo",
      name: "Zeta Service",
      category: "Jasa & Profesional",
      package: "starter",
      niche: "Jasa",
      tagline: "Layanan jasa",
      description: "Jasa umum",
      emoji: "⚙️",
      accentBg: "",
      accentText: "",
      ring: "",
      highlights: ["Layanan umum"],
    },
    {
      slug: "a-demo",
      name: "Alpha Service",
      category: "Jasa & Profesional",
      package: "starter",
      niche: "Jasa",
      tagline: "Layanan jasa",
      description: "Jasa umum",
      emoji: "⚙️",
      accentBg: "",
      accentText: "",
      ring: "",
      highlights: ["Layanan umum"],
    },
  ];

  const results = matchDemos(tieDemos, {
    usaha: "jasa",
    butuh: "katalog",
    tempat: "online-saja",
  });

  assert.equal(results.length, 2);
  assert.equal(results[0].score, results[1].score);
  assert.equal(results[0].demo.slug, "a-demo");
  assert.equal(results[1].demo.slug, "z-demo");
});

test("opsi pencocokan STEP_* memuat data dan kata kunci yang terdefinisi", () => {
  assert.ok(STEP_USAHA_OPTIONS.length > 0);
  assert.ok(STEP_BUTUH_OPTIONS.length > 0);
  assert.ok(STEP_TEMPAT_OPTIONS.length > 0);

  STEP_USAHA_OPTIONS.forEach((opt) => {
    assert.ok(opt.id.length > 0);
    assert.ok(opt.keywords.length > 0);
    assert.ok(opt.shortReason.length > 0);
  });
});
