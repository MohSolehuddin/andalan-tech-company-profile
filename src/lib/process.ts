export interface ProcessStep {
  step: number;
  slug: string;
  name: string;
  dayRange: string;
  targetOutput: string;
  ourTasks: string[];
  clientTasks: string[];
  notes?: string;
}

export const PROCESS_TIMELINE: ProcessStep[] = [
  {
    step: 1,
    slug: "brief",
    name: "Brief & Pemetaan Kebutuhan",
    dayRange: "Hari 1–2",
    targetOutput:
      "Formulir brief tervalidasi, penetapan paket layanan yang tepat, dan daftar fitur prioritas.",
    ourTasks: [
      "Menganalisis jenis bisnis, kebiasaan target pembeli, dan alur pemesanan yang paling cocok.",
      "Menyederhanakan struktur halaman agar tidak ada menu mubazir yang jarang dibuka pengguna.",
      "Menyusun daftar kebutuhan materi spesifik (nama produk/jasa, kontak, dan alamat operasional).",
    ],
    clientTasks: [
      "Menentukan fokus utama website (misal: jualan katalog, terima booking jadwal, atau profil resmi).",
      "Memberikan contoh website atau akun Instagram referensi jika ada preferensi gaya visual.",
      "Menetapkan nomor WhatsApp admin utama dan jam operasional bisnis yang akan dicantumkan.",
    ],
    notes:
      "Tidak ada kuesioner panjang berbelit. Kami mendampingi Anda merumuskan apa yang esensial untuk bisnis Anda.",
  },
  {
    step: 2,
    slug: "kontrak",
    name: "Kontrak Kerja & Pembayaran DP",
    dayRange: "Hari 3",
    targetOutput:
      "Surat perjanjian kerja tertulis ditandatangani kedua pihak, invoice resmi termin pertama (DP 50%), jadwal pengerjaan terkunci.",
    ourTasks: [
      "Mengirimkan draf kontrak kerja tertulis yang memuat ruang lingkup, durasi, hak cipta aset, dan garansi.",
      "Menerbitkan invoice resmi termin pertama dengan detail rekening perusahaan yang sah.",
      "Menyiapkan lingkungan pengembangan (repository kode dan server pementasan / staging).",
    ],
    clientTasks: [
      "Membaca dan menyetujui seluruh klausul dalam dokumen kontrak.",
      "Melakukan pembayaran Down Payment (DP) sebesar 50% sesuai invoice resmi.",
      "Menunjuk 1 orang perwakilan (PIC) dari pihak Anda untuk komunikasi materi dan revisi agar tidak tumpang tindih.",
    ],
    notes:
      "Kami tidak pernah memulai penulisan kode sebelum kontrak dan DP resmi disepakati demi transparansi kedua belah pihak.",
  },
  {
    step: 3,
    slug: "desain",
    name: "Penyusunan Tata Letak & Alur Baca",
    dayRange: "Hari 4–5",
    targetOutput:
      "Pratinjau visual tata letak halaman utama dan halaman detail yang siap diuji kenyamanannya.",
    ourTasks: [
      "Menentukan penempatan tombol aksi utama (WhatsApp, telepon, atau katalog) di posisi yang mudah dijangkau jempol.",
      "Memilih kombinasi tipografi bersih dan palet warna yang konsisten dengan identitas brand Anda.",
      "Mengirimkan pratinjau tata letak untuk memastikan susunan informasi sudah sesuai ekspektasi sebelum masuk tahap coding.",
    ],
    clientTasks: [
      "Mengirimkan file logo usaha (jika belum ada logo resmi, kami bantu susunkan tipografi nama usaha yang rapi).",
      "Memeriksa susunan hierarki informasi: apakah produk unggulan Anda sudah berada di posisi yang tepat.",
      "Memberikan tanggapan dan masukan desain dalam 1 sesi umpan balik terpadu.",
    ],
    notes:
      "Desain dirancang mengutamakan keterbacaan di layar ponsel, bukan sekadar ornamen estetika yang memperlambat website.",
  },
  {
    step: 4,
    slug: "konten",
    name: "Penyusunan Konten & Penulisan Teks",
    dayRange: "Hari 6–7",
    targetOutput:
      "Seluruh materi teks penjualan, daftar harga resmi, spesifikasi layanan, dan foto teroptimasi.",
    ourTasks: [
      "Menyunting atau menulis ulang teks penjualan agar lugas, ramah pembeli, dan bebas jargon kaku.",
      "Melakukan kompresi dan optimasi ukuran foto agar gambar tajam namun berukuran ringan (<100 KB per berkas).",
      "Menyusun template pesan WhatsApp otomatis yang langsung menyertakan judul produk saat diklik pembeli.",
    ],
    clientTasks: [
      "Mengirimkan daftar produk atau layanan beserta rincian harga yang berlaku.",
      "Mengirimkan foto produk atau tempat usaha asli (foto kamera HP dipersilakan, tidak diwajibkan foto studio).",
      "Memastikan kebenaran data legalitas, alamat cabang, atau izin praktik jika relevan untuk dicantumkan.",
    ],
    notes:
      "Jika Anda kesulitan menulis kata-kata penawaran, tim Andalan Tech akan membantu merumuskan naskah dasarnya.",
  },
  {
    step: 5,
    slug: "build",
    name: "Pengembangan Sistem & Optimasi Kecepatan",
    dayRange: "Hari 8–10",
    targetOutput:
      "Website utuh fungsional berjalan di tautan pementasan rahasia (staging URL) dengan skor kecepatan tinggi.",
    ourTasks: [
      "Membangun antarmuka menggunakan kerangka kerja Next.js dan React modern tanpa plugin pihak ketiga yang rawan lemot.",
      "Menerapkan optimasi struktur SEO dasar (meta tags, Open Graph, sitemap XML, dan schema markup data usaha).",
      "Menguji seluruh fungsi interaktif seperti tombol WhatsApp, katalog varian, dan navigasi accordion.",
    ],
    clientTasks: [
      "Tidak ada tugas teknis bagi klien pada fase ini. Anda dapat fokus menjalankan bisnis harian sementara sistem kami rakit.",
    ],
    notes:
      "Kami membangun website dari fondasi kode bersih, sehingga website Anda ringan dan tidak mudah rusak saat diperbarui.",
  },
  {
    step: 6,
    slug: "cek-di-hp",
    name: "Pengujian di Ponsel Klien & Revisi Minor",
    dayRange: "Hari 11–12",
    targetOutput:
      "Tautan uji coba dicoba langsung oleh klien di HP sendiri, perbaikan minor diselesaikan tuntas.",
    ourTasks: [
      "Mengirimkan tautan pementasan privat yang bisa diakses langsung dari ponsel Anda tanpa perlu install aplikasi.",
      "Menguji kecepatan muat halaman pada koneksi jaringan seluler nyata (bukan hanya Wi-Fi kantor cepat).",
      "Menerapkan revisi minor terhadap perbaikan teks, penggantian foto, atau penyesuaian tata letak tombol.",
    ],
    clientTasks: [
      "Membuka tautan demo langsung dari smartphone pribadi Anda (Android maupun iPhone).",
      "Mencoba mengklik tombol WhatsApp untuk memastikan pesan terkirim ke admin yang dituju dengan isi yang benar.",
      "Mengirimkan daftar catatan perbaikan dalam satu rekap pesan agar bisa kami tuntaskan serentak.",
    ],
    notes:
      "Pengujian langsung di HP Anda adalah tolok ukur nyata. Jika Anda nyaman menggunakannya, calon pembeli Anda pun akan merasakan hal yang sama.",
  },
  {
    step: 7,
    slug: "launch",
    name: "Peluncuran Resmi, Setup Domain & Serah Terima",
    dayRange: "Hari 13–14",
    targetOutput:
      "Website tayang di domain utama (.com/.id) dengan enkripsi HTTPS (SSL), Google Search Console aktif, pelunasan termin akhir.",
    ourTasks: [
      "Menghubungkan nama domain pilihan atas nama kepemilikan Anda ke server cloud hosting berperforma tinggi.",
      "Mengonfigurasi sertifikat keamanan SSL gratis otomatis agar website berstatus aman (gembok hijau/HTTPS).",
      "Mendaftarkan sitemap website ke Google Search Console agar mulai dipindai dan diindeks mesin pencari Google.",
      "Menyerahkan dokumentasi panduan ringkas dan membuka masa garansi pendampingan operasional selama 30 hari.",
    ],
    clientTasks: [
      "Memberikan akses pengelolaan DNS domain (atau tim Andalan Tech yang memfasilitasi pendaftaran domain atas nama Anda).",
      "Memverifikasi bahwa website telah tayang sempurna di alamat domain resmi.",
      "Melakukan pembayaran pelunasan termin kedua (50%) sesuai dengan kesepakatan kontrak.",
    ],
    notes:
      "Setelah peluncuran, kami tidak meninggalkan Anda. Masa garansi 30 hari memastikan setiap penyesuaian minor pasca tayang ditangani dengan cepat.",
  },
];
