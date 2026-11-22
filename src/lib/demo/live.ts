// 12 demo proyek hidup (Andalan Go Kit, /demo/proyek) — berbeda dari 62 template statis
// di compro: demo ini punya alur yang bisa diisi pengunjung lalu menghasilkan kode + rincian biaya.
//
// Basis URL diatur lewat NEXT_PUBLIC_DEMO_BASE (mis. https://demo.andalan.tech).
// Kalau kosong, band "demo hidup" tidak ditampilkan sama sekali — tidak ada tautan mati.

export type LiveDemo = {
  slug: string;
  name: string;
  vertical: string;
  /** Arah visual yang dipakai demo (unik per demo). */
  signature: string;
  /** Satu kalimat: apa yang bisa dicoba pengunjung. */
  flow: string;
};

export const liveDemos: LiveDemo[] = [
  {
    slug: "klinik-gigi",
    name: "Klinik Gigi Bumi Dental",
    vertical: "Kesehatan",
    signature: "Klinis Tenang",
    flow: "Pilih dokter & slot, dapat kode booking + estimasi biaya + nomor antrean.",
  },
  {
    slug: "laundry-kiloan",
    name: "Laundry Kilat 6 Jam",
    vertical: "Jasa",
    signature: "Nota Cucian",
    flow: "Hitung kiloan + antar-jemput, keluar struk dengan total dan jam selesai.",
  },
  {
    slug: "bimbel",
    name: "Bimbel Cerdas Juara",
    vertical: "Pendidikan",
    signature: "Papan Tulis",
    flow: "Pilih program & jumlah sesi, lihat biaya bulanan dan jadwal kelas.",
  },
  {
    slug: "servis-ac",
    name: "Teknisi AC Panggilan",
    vertical: "Jasa Teknis",
    signature: "Blueprint Teknis",
    flow: "Isi jumlah unit, jenis layanan, jarak — keluar total, durasi, dan work order.",
  },
  {
    slug: "katering-mingguan",
    name: "Dapur Sehat Mingguan",
    vertical: "Kuliner",
    signature: "Bento Hangat",
    flow: "Susun paket harian + porsi, lihat total langganan seminggu.",
  },
  {
    slug: "toko-bangunan",
    name: "Toko Bangunan Sumber Rejeki",
    vertical: "Retail",
    signature: "Katalog Toko",
    flow: "Masukkan luas dinding, dapat kebutuhan material + RAB siap dibawa ke kasir.",
  },
  {
    slug: "villa-homestay",
    name: "Villa Ombak",
    vertical: "Hospitality",
    signature: "Poster Tropis Sunyi",
    flow: "Pilih tanggal & tipe kamar, lihat total menginap dan DP 30%.",
  },
  {
    slug: "apotek",
    name: "Apotek Sehat Terdekat",
    vertical: "Kesehatan",
    signature: "Label Apotek",
    flow: "Pilih kategori & jumlah box, dapat total + jam pesanan siap diambil.",
  },
  {
    slug: "koperasi",
    name: "KSP Makmur Bersama",
    vertical: "Keuangan",
    signature: "Buku Besar",
    flow: "Simulasikan pinjaman + tenor, lihat angsuran dan total bunga.",
  },
  {
    slug: "ppdb-pesantren",
    name: "PPDB Pesantren Al-Hikmah",
    vertical: "Pendidikan",
    signature: "Arsip Akademik",
    flow: "Pilih jenjang & jalur pendaftaran, keluar rincian daftar ulang + kode pendaftaran.",
  },
  {
    slug: "studio-foto",
    name: "Studio Cahaya",
    vertical: "Kreatif",
    signature: "Darkroom Tembaga",
    flow: "Pilih paket sesi + add-on, lihat total dan DP 30%.",
  },
  {
    slug: "sewa-tenda",
    name: "Sewa Tenda Berkah",
    vertical: "Event",
    signature: "Spanduk Pasar Malam",
    flow: "Pilih paket acara + perlengkapan ekstra, lihat total dan DP 40%.",
  },
];

/** Basis URL katalog demo hidup; string kosong kalau belum dikonfigurasi. */
export function liveDemoBase(): string {
  const raw = process.env.NEXT_PUBLIC_DEMO_BASE ?? "";
  return raw.trim().replace(/\/+$/, "");
}

/** URL halaman satu demo, atau null kalau basis belum diset. */
export function liveDemoUrl(slug: string): string | null {
  const base = liveDemoBase();
  return base ? `${base}/demo/proyek/${slug}` : null;
}

/** URL katalog 12 demo proyek hidup, atau null kalau basis belum diset. */
export function liveProyekUrl(): string | null {
  const base = liveDemoBase();
  return base ? `${base}/demo/proyek` : null;
}

/** URL alat Cek Skor Website Gratis, atau null kalau basis belum diset. */
export function liveSkorWebUrl(): string | null {
  const base = liveDemoBase();
  return base ? `${base}/skor-web` : null;
}

/** URL demo Order/Kuliner hidup, atau null kalau basis belum diset. */
export function liveKulinerUrl(): string | null {
  const base = liveDemoBase();
  return base ? `${base}/demo/kuliner` : null;
}

/** URL galeri 25 tema Order/Kuliner, atau null kalau basis belum diset. */
export function liveKulinerTemaUrl(): string | null {
  const base = liveDemoBase();
  return base ? `${base}/demo/kuliner/tema` : null;
}

/** URL demo Booking Barbershop hidup, atau null kalau basis belum diset. */
export function liveBookingUrl(): string | null {
  const base = liveDemoBase();
  return base ? `${base}/demo` : null;
}
