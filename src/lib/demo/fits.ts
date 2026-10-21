import type { DemoFit, DemoItem } from "./types";

export const DEMO_FITS: Record<string, DemoFit> = {
  warung: {
    good: [
      "Warung makan atau kedai yang ingin terima pesanan via WhatsApp tanpa potongan komisi aplikasi",
      "Menampilkan menu harian, paket makan hemat, dan jam buka tempat makan",
    ],
    notFor: [
      "Restoran waralaba besar yang butuh integrasi POS kasir dan printer dapur otomatis",
      "Sistem reservasi meja interaktif multi-lantai",
    ],
  },
  bakso: {
    good: [
      "Kedai bakso & mie ayam yang ingin pesanan takeaway atau delivery masuk rapi ke WhatsApp",
      "Menampilkan pilihan porsi, varian kuah, dan titik lokasi Google Maps yang akurat",
    ],
    notFor: [
      "Jaringan waralaba nasional dengan pelacakan stok bahan baku terpusat multi-gudang",
      "Aplikasi kasir mandiri self-service tablet di setiap meja",
    ],
  },
  laundry: {
    good: [
      "Usaha laundry kiloan atau satuan dengan layanan antar-jemput cucian terjadwal",
      "Daftar tarif layanan transparan dan konfirmasi nota otomatis ke WhatsApp",
    ],
    notFor: [
      "Pabrik laundry garmen industri skala kontainer",
      "Sistem pelacakan mesin cuci otomatis berbasis RFID pabrikan",
    ],
  },
  kafe: {
    good: [
      "Coffee shop atau kafe santai yang ingin menampilkan suasana tempat, menu kopi, & rute lokasi",
      "Reservasi meja santai atau pesanan tempat acara komunitas via WhatsApp",
    ],
    notFor: [
      "Jaringan kedai kopi internasional dengan aplikasi loyalty point & e-wallet tersendiri",
      "Sistem barcode order per meja yang terhubung ke alur display dapur otomatis",
    ],
  },
  bengkel: {
    good: [
      "Bengkel motor atau mobil lokal untuk booking jadwal servis berkala & konsultasi keluhan",
      "Daftar estimasi biaya servis rutin dan penunjuk arah bengkel di Google Maps",
    ],
    notFor: [
      "Distributor suku cadang grosir dengan katalog puluhan ribu nomor seri sparepart",
      "Sistem scanner diagnostik mesin kendaraan berbasis cloud terintegrasi",
    ],
  },
  salon: {
    good: [
      "Salon kecantikan, hair studio, atau nail art yang butuh reservasi jam perawatan",
      "Daftar paket layanan perawatan, foto hasil pengerjaan, dan profil kapster",
    ],
    notFor: [
      "Distributor produk kosmetik B2B skala pabrik",
      "Sistem antrean mesin terpusat rumah sakit",
    ],
  },
  klinik: {
    good: [
      "Klinik pratama atau dokter spesialis untuk informasi jadwal praktek & janji temu pasien",
      "Daftar layanan medis dasar, informasi rujukan, dan alamat lokasi klinik",
    ],
    notFor: [
      "Rumah sakit umum tipe A dengan integrasi BPJS bridging & rekam medis SIMRS lengkap",
      "Sistem manajemen bangsal rawat inap terpusat",
    ],
  },
  toko: {
    good: [
      "Toko retail, grosir kecil, atau UMKM barang fisik dengan katalog produk teratur",
      "Pesanan belanja masuk langsung dalam format teks rapi ke WhatsApp admin",
    ],
    notFor: [
      "Marketplace multi-vendor berskala besar dengan ribuan pelapak bebas",
      "Toko online dengan integrasi ekspedisi otomatis resi gudang massal",
    ],
  },
  katering: {
    good: [
      "Usaha katering harian, nasi box kantor, tumpeng, atau paket prasmanan hajatan",
      "Daftar pilihan menu lauk, simulasi porsi tamu, dan konsultasi tanggal via WhatsApp",
    ],
    notFor: [
      "Katering maskapai penerbangan dengan standar audit logistik internasional",
      "Pabrik makanan siap saji massal kapasitas puluhan ribu porsi per jam",
    ],
  },
  barbershop: {
    good: [
      "Barbershop yang ingin pelanggan booking jam potong dan kapster pilihan tanpa antre lama",
      "Katalog gaya cukur rambut dan daftar harga layanan grooming pria",
    ],
    notFor: [
      "Toko grosir alat cukur rambut impor lintas negara",
      "Sistem waralaba barbershop dengan pembagian royalti otomatis per mesin kasir",
    ],
  },
  apotek: {
    good: [
      "Apotek mandiri atau toko obat untuk informasi ketersediaan obat bebas, vitamin, & apoteker",
      "Alamat lokasi apotek, jam operasional jaga, dan jalur darurat WhatsApp",
    ],
    notFor: [
      "Distributor besar farmasi (PBF) dengan alur faktur pajak B2B pemerintah",
      "Sistem penebusan resep obat keras narkotika terpusat nasional",
    ],
  },
  properti: {
    good: [
      "Agen properti independen, kantor broker lokal, atau developer cluster perumahan",
      "Pajang foto unit, spesifikasi bangunan, estimasi cicilan KPR, dan kontak sales",
    ],
    notFor: [
      "Portal agregator properti terbuka dengan jutaan listing agen bebas",
      "Sistem sewa gedung pencakar langit dengan penagihan tagihan utilitas cerdas",
    ],
  },
};

export const getDemoFit = (demo: DemoItem): DemoFit => {
  const custom = DEMO_FITS[demo.slug];
  if (custom && custom.good?.length > 0 && custom.notFor?.length > 0) {
    return {
      good: custom.good.slice(0, 2),
      notFor: custom.notFor.slice(0, 2),
    };
  }

  // Fallback bila demo belum ada di daftar spesifik
  const fallbackGood = demo.highlights.slice(0, 2);
  const good =
    fallbackGood.length > 0
      ? fallbackGood
      : ["Usaha yang ingin tampil profesional", "Pesanan & konsultasi via WhatsApp"];

  const notFor = [
    "Sistem berskala enterprise dengan kebutuhan multi-cabang kompleks",
    "Integrasi sistem internal kustom dengan alur data lintas server",
  ];

  return { good: good.slice(0, 2), notFor: notFor.slice(0, 2) };
};
