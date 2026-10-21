import type { DemoCategory, DemoItem } from "./types";

export interface MatchOption {
  id: string;
  label: string;
  keywords: string[];
  shortReason: string;
  preferredCategory?: DemoCategory;
}

export const STEP_USAHA_OPTIONS: MatchOption[] = [
  {
    id: "kuliner",
    label: "Kuliner & Makanan",
    keywords: [
      "kuliner",
      "makanan",
      "minuman",
      "f&b",
      "restoran",
      "kafe",
      "warung",
      "bakso",
      "katering",
      "ayam",
      "bakery",
      "kue",
      "food",
    ],
    preferredCategory: "Kuliner & F&B",
    shortReason: "kamu jual makanan atau kuliner",
  },
  {
    id: "jasa",
    label: "Jasa & Servis",
    keywords: [
      "jasa",
      "servis",
      "laundry",
      "bengkel",
      "kontraktor",
      "fotografi",
      "interior",
      "legal",
      "logistik",
      "percetakan",
      "service",
    ],
    preferredCategory: "Jasa & Profesional",
    shortReason: "kamu menawarkan jasa atau keahlian",
  },
  {
    id: "toko",
    label: "Toko & Retail",
    keywords: [
      "toko",
      "retail",
      "fashion",
      "elektronik",
      "kelontong",
      "madura",
      "emas",
      "minimarket",
      "produk",
      "jual",
      "belanja",
    ],
    preferredCategory: "Retail & Toko",
    shortReason: "kamu jualan produk barang fisik",
  },
  {
    id: "kesehatan",
    label: "Kesehatan & Kecantikan",
    keywords: [
      "kesehatan",
      "klinik",
      "apotek",
      "dokter",
      "gigi",
      "salon",
      "barbershop",
      "spa",
      "skincare",
      "hewan",
      "perawatan",
    ],
    preferredCategory: "Kesehatan & Kecantikan",
    shortReason: "kamu melayani kesehatan atau perawatan diri",
  },
  {
    id: "properti",
    label: "Properti, Rental & Otomotif",
    keywords: [
      "properti",
      "apartemen",
      "rental",
      "mobil",
      "motor",
      "hotel",
      "travel",
      "dealer",
      "sewa",
      "villa",
      "otomotif",
    ],
    preferredCategory: "Properti, Travel & Otomotif",
    shortReason: "kamu mengelola properti, persewaan, atau kendaraan",
  },
  {
    id: "pendidikan",
    label: "Pendidikan & Lembaga",
    keywords: [
      "pendidikan",
      "bimbel",
      "kursus",
      "sekolah",
      "kampus",
      "paud",
      "pesantren",
      "belajar",
      "les",
      "akademi",
    ],
    preferredCategory: "Pendidikan & Teknologi",
    shortReason: "kamu mengelola tempat edukasi atau kursus",
  },
];

export const STEP_BUTUH_OPTIONS: MatchOption[] = [
  {
    id: "pesanan-wa",
    label: "Terima pesanan via WhatsApp",
    keywords: [
      "whatsapp",
      "pesan",
      "order",
      "delivery",
      "wa",
      "keranjang",
      "menu",
      "pembelian",
      "takeaway",
    ],
    shortReason: "butuh pesanan langsung masuk via WhatsApp",
  },
  {
    id: "booking",
    label: "Booking jadwal / janji temu",
    keywords: [
      "booking",
      "reservasi",
      "jadwal",
      "janji",
      "antrean",
      "meja",
      "slot",
      "konsultasi",
      "perawatan",
    ],
    shortReason: "butuh pelanggan bisa booking jadwal atau janji temu",
  },
  {
    id: "katalog",
    label: "Pamer katalog & portofolio",
    keywords: [
      "katalog",
      "portofolio",
      "daftar",
      "galeri",
      "menu",
      "harga",
      "produk",
      "varian",
      "koleksi",
      "proyek",
    ],
    shortReason: "butuh menampilkan katalog produk atau karya yang rapi",
  },
  {
    id: "profil-lokasi",
    label: "Muncul di Google & info lokasi",
    keywords: [
      "maps",
      "lokasi",
      "profil",
      "alamat",
      "cabang",
      "kontak",
      "google",
      "rute",
      "jam buka",
    ],
    shortReason: "butuh profil bisnis jelas dan mudah dicari di Google Maps",
  },
];

export const STEP_TEMPAT_OPTIONS: MatchOption[] = [
  {
    id: "toko-fisik",
    label: "Punya ruko / tempat fisik",
    keywords: [
      "lokasi",
      "cabang",
      "meja",
      "dine-in",
      "outlet",
      "toko",
      "alamat",
      "kunjungan",
      "tempat",
      "bengkel",
      "klinik",
      "studio",
    ],
    shortReason: "untuk mendatangkan pelanggan ke lokasi fisik",
  },
  {
    id: "home-service",
    label: "Layanan antar / datang ke rumah",
    keywords: [
      "antar",
      "jemput",
      "panggilan",
      "home service",
      "delivery",
      "pesan",
      "rumah",
      "kirim",
      "jemput",
    ],
    shortReason: "untuk layanan antar-jemput atau panggilan ke rumah",
  },
  {
    id: "online-saja",
    label: "Online saja (kirim ekspedisi / tanpa ruko)",
    keywords: [
      "online",
      "kirim",
      "ekspedisi",
      "paket",
      "seluruh indonesia",
      "digital",
      "website",
      "nasional",
    ],
    shortReason: "secara online tanpa batasan lokasi ruko fisik",
  },
];

export interface MatchAnswers {
  usaha?: string;
  butuh?: string;
  tempat?: string;
}

export interface MatchResult {
  demo: DemoItem;
  score: number;
  reason: string;
}

/**
 * Fungsi murni pencocokan demo berdasarkan kata kunci (bukan AI).
 * Menghitung skor kemiripan antara preferensi pengguna dan metadata demo (category, niche, highlights, description).
 */
export const matchDemos = (
  items: DemoItem[],
  answers: MatchAnswers
): MatchResult[] => {
  const usahaOpt = STEP_USAHA_OPTIONS.find((o) => o.id === answers.usaha);
  const butuhOpt = STEP_BUTUH_OPTIONS.find((o) => o.id === answers.butuh);
  const tempatOpt = STEP_TEMPAT_OPTIONS.find((o) => o.id === answers.tempat);

  if (!usahaOpt || !butuhOpt || !tempatOpt) {
    return [];
  }

  const scored: MatchResult[] = items.map((demo) => {
    let score = 0;
    const searchableText = [
      demo.name,
      demo.category,
      demo.niche,
      demo.tagline,
      demo.description,
      ...demo.highlights,
    ]
      .join(" ")
      .toLowerCase();

    // 1. Skor Usaha
    if (usahaOpt.preferredCategory && demo.category === usahaOpt.preferredCategory) {
      score += 25;
    }
    for (const kw of usahaOpt.keywords) {
      if (searchableText.includes(kw)) {
        score += 4;
      }
    }

    // 2. Skor Kebutuhan
    for (const kw of butuhOpt.keywords) {
      // Prioritaskan highlights
      const highlightMatch = demo.highlights.some((h) =>
        h.toLowerCase().includes(kw)
      );
      if (highlightMatch) {
        score += 6;
      } else if (searchableText.includes(kw)) {
        score += 3;
      }
    }

    // 3. Skor Tempat
    for (const kw of tempatOpt.keywords) {
      if (searchableText.includes(kw)) {
        score += 2;
      }
    }

    // Alasan harus khas per demo: sebut satu keunggulan nyata dari demo ini,
    // bukan kalimat generik yang sama untuk ketiga rekomendasi.
    const fitHighlight =
      demo.highlights.find((h) =>
        butuhOpt.keywords.some((kw) => h.toLowerCase().includes(kw))
      ) ?? demo.highlights[0];

    const reason =
      `Cocok karena ${usahaOpt.shortReason} dan ${butuhOpt.shortReason} ${tempatOpt.shortReason}. ` +
      `Contoh ${demo.name} sudah punya ${fitHighlight}.`;

    return {
      demo,
      score,
      reason,
    };
  });

  // Urutkan berdasarkan skor tertinggi, jika skor sama urutkan berdasarkan slug alfabetis
  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.demo.slug.localeCompare(b.demo.slug);
  });

  // Ambil 3 demo teratas
  return scored.slice(0, 3);
};
