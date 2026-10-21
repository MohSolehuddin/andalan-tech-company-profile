export interface MockupDetails {
  headline: string;
  subheadline: string;
  badgeText: string;
  loadTimeEstimate: string;
  summary: string;
  points: string[];
}

export interface ProductionNote {
  id: string;
  slug: string;
  niche: string;
  title: string;
  subtitle: string;
  demoUrl: string;
  internalDisclaimer: string;
  before: {
    label: string;
    description: string;
    mockup: MockupDetails;
  };
  after: {
    label: string;
    description: string;
    mockup: MockupDetails;
  };
  reason: string;
  tradeoff: string;
}

export const PRODUCTION_NOTES: ProductionNote[] = [
  {
    id: "warung-makan",
    slug: "warung",
    niche: "Kuliner Tradisional",
    title: "Warung Makan: Dari Foto Stok Studio Mewah ke Blok Warna & Menu Teks",
    subtitle:
      "Studi kasus internal pembuatan demo warung makan dengan anggaran visual terbatas tanpa sesi foto studio.",
    demoUrl: "/demo/warung",
    internalDisclaimer:
      "Catatan produksi demo internal Andalan Tech. Bukan proyek komersial klien berbayar atau klaim omzet tertentu.",
    before: {
      label: "Versi Awal (v1)",
      description:
        "Memakai foto stok porselen studio internasional, carousel gambar otomatis, dan jargon 'kelezatan autentik bintang lima'.",
      mockup: {
        headline: "Sensasi Kuliner Warisan Tradisi Autentik",
        subheadline:
          "Menghadirkan harmoni rempah nusantara terbaik dengan pengalaman bersantap eksklusif setiap saat.",
        badgeText: "Versi 1: Foto Stok Studio (2.8 MB)",
        loadTimeEstimate: "4,6 detik di jaringan 4G",
        summary:
          "Tampilan terlihat seperti restoran hotel mewah luar negeri, namun gagal menampilkan menu asli.",
        points: [
          "Foto piring keramik barat tidak cocok dengan menu ramesan dan ayam goreng lengkuas yang dijual.",
          "Ukuran file gambar stok mencapai 2,8 MB sehingga lambat dibuka di HP pelanggan yang sedang lapar.",
          "Harga menu tersembunyi di dalam slider foto bertingkat yang sulit diklik.",
        ],
      },
    },
    after: {
      label: "Versi Akhir (v2)",
      description:
        "Membuang slider foto stok, menggantinya dengan blok warna kontras, kartu daftar harga transparan, dan foto asli apa adanya.",
      mockup: {
        headline: "Nasi Rames & Lauk Harian Bu Siti",
        subheadline:
          "Buka setiap hari 08.00–17.00. Pesan bungkus siap ambil lewat WhatsApp tanpa antre di etalase.",
        badgeText: "Versi 2: Teks Bersih & Cepat (84 KB)",
        loadTimeEstimate: "0,5 detik di jaringan 4G",
        summary:
          "Struktur informasi jujur, harga terpampang jelas di layar pertama, siap pesan sekali ketuk.",
        points: [
          "Daftar menu teks jelas: Nasi Ayam Lengkuas Rp 18.000, Es Teh Manis Rp 4.000.",
          "Ukuran total halaman di bawah 90 KB, langsung terbuka seketika di ponsel mana pun.",
          "Tombol WhatsApp mengarahkan daftar pesanan langsung ke kasir warung.",
        ],
      },
    },
    reason:
      "Pemilik warung tidak memiliki biaya untuk menyewa fotografer makanan profesional, dan foto kiriman ponsel berkualitas rendah serta remang-remang. Jika kami tetap memaksakan foto stok studio barat, calon pembeli yang datang langsung akan merasa kecewa karena tampilan piring di web sangat berbeda dengan kenyataan di etalase. Pendekatan blok warna tegas dan teks harga transparan terbukti jauh lebih jujur dan mencegah komplain pembeli.",
    tradeoff:
      "Visual tidak terlihat gemerlap seperti profil restoran fine-dining di majalah, namun kecepatan muat melonjak 8x lipat dan pelanggan mendapatkan kepastian harga serta ketersediaan lauk dalam hitungan detik.",
  },
  {
    id: "bengkel-motor",
    slug: "bengkel",
    niche: "Otomotif & Servis",
    title: "Bengkel Motor: Dari Formulir 8 Kolom ke Tombol Darurat Satu Ketukan",
    subtitle:
      "Pengujian antarmuka untuk pengendara yang membutuhkan bantuan servis cepat di pinggir jalan.",
    demoUrl: "/demo/bengkel",
    internalDisclaimer:
      "Catatan produksi demo internal Andalan Tech. Berdasarkan pengujian alur navigasi darurat pada perangkat mobile.",
    before: {
      label: "Versi Awal (v1)",
      description:
        "Menyediakan formulir reservasi online lengkap dengan 8 kolom input wajib sebelum pelanggan bisa menghubungi bengkel.",
      mockup: {
        headline: "Sistem Booking Jadwal Servis Terintegrasi",
        subheadline:
          "Silakan lengkapi formulir pendaftaran kendaraan Anda untuk reservasi pit servis bengkel resmi.",
        badgeText: "Versi 1: Form Reservasi 8 Kolom",
        loadTimeEstimate: "3,8 detik di jaringan 4G",
        summary:
          "Birokrasi formulir rumit yang menuntut pengisian detail teknis kendaraan saat pengguna sedang terburu-buru.",
        points: [
          "Pengguna wajib mengisi nomor rangka, tahun perakitan, dan jenis oli sebelum bisa mengirim pesan.",
          "Tingkat pembatalan (drop-off) mencapai 85% karena pengunjung frustrasi mengetik panjang di HP.",
          "Lokasi bengkel dan nomor darurat mekanik tertimbun di bagian footer bawah.",
        ],
      },
    },
    after: {
      label: "Versi Akhir (v2)",
      description:
        "Menghapus seluruh kolom formulir panjang, menggantinya dengan tabel tarif jasa rutin dan 1 tombol pesan darurat otomatis.",
      mockup: {
        headline: "Bengkel Motor Berkah: Servis Ringan & Derek Panggilan",
        subheadline:
          "Mogok di jalan atau butuh ganti oli tanpa antre? Ketuk WhatsApp, mekanik kami siap meluncur.",
        badgeText: "Versi 2: Kontak Darurat 1 Ketukan",
        loadTimeEstimate: "0,6 detik di jaringan 4G",
        summary:
          "Fokus pada tombol WhatsApp satu ketukan dengan pesan otomatis berisi merek motor dan titik lokasi.",
        points: [
          "Tabel tarif jasa transparan: Servis Ringan Rp 45.000, Ganti Oli Rp 15.000.",
          "Tombol panggilan darurat berukuran besar di bagian bawah layar yang mudah dijangkau satu tangan.",
          "Peta petunjuk arah Google Maps terintegrasi langsung di layar pembuka.",
        ],
      },
    },
    reason:
      "Sebagian besar pengendara motor yang mengakses website bengkel adalah orang yang sedang mengalami masalah di jalan atau ingin servis kilat saat istirahat kerja. Mereka memegang ponsel dengan satu tangan di trotoar atau tepi jalan. Memaksa mereka mengetik nomor polisi dan tahun kendaraan di kolom formulir kecil adalah kegagalan desain yang nyata. Tombol chat WhatsApp langsung menyelesaikan masalah mereka dalam 2 ketukan.",
    tradeoff:
      "Data riwayat servis tidak terekam otomatis ke dalam sistem basis data bengkel secara rapi dan harus dicatat manual oleh staf kasir, namun peluang mendapatkan pelanggan baru meningkat karena tidak ada hambatan formulir.",
  },
  {
    id: "klinik-kesehatan",
    slug: "klinik",
    niche: "Layanan Kesehatan",
    title: "Klinik Pratama: Dari Video Interior Megah ke Jadwal Dokter Hari Ini",
    subtitle:
      "Penyederhanaan informasi kritis bagi pasien yang membutuhkan pertolongan cepat tanpa distorsi multimedia.",
    demoUrl: "/demo/klinik",
    internalDisclaimer:
      "Catatan produksi demo internal Andalan Tech. Riset antarmuka fasilitas kesehatan primer tingkat kecamatan.",
    before: {
      label: "Versi Awal (v1)",
      description:
        "Memasang video latar belakang berukuran besar tentang fasilitas klinik serta animasi interaktif dokter tersenyum.",
      mockup: {
        headline: "Pelayanan Kesehatan Holistik & Modern Berstandar Internasional",
        subheadline:
          "Menyajikan kenyamanan ruang perawatan premium dengan fasilitas mutakhir demi kenyamanan Anda.",
        badgeText: "Versi 1: Video Latar 12 MB",
        loadTimeEstimate: "5,4 detik di jaringan 4G",
        summary:
          "Video berat yang memakan kuota pengunjung dan menunda kemunculan informasi jadwal dokter umum.",
        points: [
          "Video latar 12 MB membuat peramban ponsel lawas tersendat dan boros kuota paket data pasien.",
          "Pengunjung harus menggulir melewati 4 seksi promosi hanya untuk mengecek apakah dokter gigi buka hari ini.",
          "Nomor telepon darurat UGD berupa teks kecil di sudut kanan atas.",
        ],
      },
    },
    after: {
      label: "Versi Akhir (v2)",
      description:
        "Menghilangkan semua video dan animasi berat, memindahkan jadwal dokter aktif hari ini langsung ke bagian atas halaman.",
      mockup: {
        headline: "Klinik Sehat Bersama: Dokter Umum & Gigi",
        subheadline:
          "Praktik Senin–Sabtu 08.00–21.00. Pasien BPJS & Umum diterima. Cek jadwal dokter yang jaga hari ini di bawah.",
        badgeText: "Versi 2: Utamakan Jadwal & Kontak (65 KB)",
        loadTimeEstimate: "0,4 detik di jaringan 4G",
        summary:
          "Informasi esensial dokter jaga, jam operasional, dan nomor ambulans tampil tanpa menunggu aset video.",
        points: [
          "Kotak status dokter jaga hari ini langsung tampak begitu halaman pertama kali dibuka.",
          "Tombol panggilan darurat dan nomor ambulans berlatar kontras tinggi dengan akses instan.",
          "Daftar poli dan biaya konsultasi awal dipaparkan tanpa istilah medis berbelit.",
        ],
      },
    },
    reason:
      "Orang yang membuka website klinik biasanya sedang demam, sakit gigi hebat, atau orang tua yang mencemaskan balitanya. Mereka tidak datang untuk menonton tur virtual klinik. Kebutuhan mutlak mereka adalah kepastian: dokter siapa yang bertugas hari ini, apakah nomor antrean masih tersedia, dan di mana alamat pastinya. Video latar 12 MB justru menambah kepanikan karena halaman terasa berat dan lambat dibuka.",
    tradeoff:
      "Situs terlihat lebih tenang dan fungsional tanpa efek gerak modern, namun waktu respons muat halaman turun ke 0,4 detik dan pasien langsung mendapatkan nomor pendaftaran klinik.",
  },
  {
    id: "laundry-kiloan",
    slug: "laundry",
    niche: "Jasa Kebersihan",
    title: "Laundry Kiloan: Dari Kalkulator Berat Interaktif ke Daftar Harga Per Kilo Pasti",
    subtitle:
      "Menghilangkan fitur interaktif yang membingungkan pelanggan demi kecepatan transaksi penjemputan.",
    demoUrl: "/demo/laundry",
    internalDisclaimer:
      "Catatan produksi demo internal Andalan Tech. Evaluasi alur konversi layanan antar-jemput cuci perumahan.",
    before: {
      label: "Versi Awal (v1)",
      description:
        "Menyediakan slider timbangan berat dinamis yang menghitung estimasi biaya berdasarkan gramasi pakaian.",
      mockup: {
        headline: "Kalkulator Estimasi Biaya Laundry Presisi",
        subheadline:
          "Geser timbangan di bawah untuk memprediksi total biaya cuci sesuai perkiraan berat pakaian kotor Anda.",
        badgeText: "Versi 1: Slider Interaktif Rumit",
        loadTimeEstimate: "3,1 detik di jaringan 4G",
        summary:
          "Kalkulator teknis yang jarang disentuh karena pelanggan rumahan tidak memiliki timbangan pakaian.",
        points: [
          "Pelanggan diminta menggeser slider kilogram yang tidak realistis karena mereka tidak tahu berat cuciannya.",
          "Opsi pewangi dan opsi suhu air membingungkan pelanggan yang hanya butuh cuci setrika bersih.",
          "Tombol pesan jemput baru aktif setelah slider digeser hingga nilai tertentu.",
        ],
      },
    },
    after: {
      label: "Versi Akhir (v2)",
      description:
        "Mengganti seluruh kalkulator dengan tabel 3 paket utama, jam penjemputan harian, dan kepastian 'ditimbang di tempat'.",
      mockup: {
        headline: "Laundry Kilat Bersih: Jemput & Antar Gratis",
        subheadline:
          "Cuci setrika rapi mulai Rp 8.000/kg. Ditimbang langsung di depan Anda saat penjemputan.",
        badgeText: "Versi 2: Tabel Tarif Pasti",
        loadTimeEstimate: "0,5 detik di jaringan 4G",
        summary:
          "Tabel tarif pasti tanpa kalkulator rumit, dilengkapi jadwal kurir jemput pagi dan sore.",
        points: [
          "Tabel tarif flat: Cuci Kering Lipat Rp 6.000/kg, Cuci Setrika Rp 8.000/kg, Bedcover Rp 25.000/pcs.",
          "Penegasan bahwa kurir membawa timbangan digital gantung saat menjemput pakaian.",
          "Satu formulir chat WhatsApp ringkas: 'Alamat jemput + waktu yang diinginkan'.",
        ],
      },
    },
    reason:
      "Dalam survei kecil kepada ibu rumah tangga dan anak kos, tidak ada satu pun yang menimbang keranjang cucian sebelum memesan laundry. Slider interaktif tersebut adalah fitur pamer teknologi yang justru membebani pengguna. Begitu kami menggantinya dengan tarif per kilo flat dan jaminan 'timbang di depan pintu', alur pemesanan jemput cucian menjadi sangat lancar.",
    tradeoff:
      "Pemilik laundry tidak mengetahui estimasi total rupiah saat pesan jemput pertama masuk, tetapi volume order jemputan naik karena pelanggan tidak lagi ragu memesan.",
  },
];
