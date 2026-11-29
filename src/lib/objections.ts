import { formatIDR, tierById } from "./pricing";

export interface ObjectionItem {
  id: string;
  category: string;
  question: string;
  coreObjection: string;
  answer: string;
  actionTip?: string;
  isHonestRefusal?: boolean;
}

export const OBJECTIONS: ObjectionItem[] = [
  {
    id: "instagram-vs-website",
    category: "Perlu atau Tidak",
    question: "Sudah punya Instagram dan TikTok yang aktif, kenapa masih perlu website?",
    coreObjection:
      "Media sosial sudah gratis dan punya banyak follower, buat apa mengeluarkan biaya lagi untuk website?",
    answer:
      "Media sosial sangat bagus untuk menarik perhatian baru, namun sangat buruk untuk mengarsipkan informasi penting bisnis. Di Instagram, pembeli sering kebingungan mencari daftar harga terbaru, rute alamat cabang, atau jam operasional yang sudah tertimbun puluhan postingan lama. Akibatnya, calon pembeli harus bolak-balik bertanya lewat DM dan menunggu admin membalas. Jika admin lambat membalas 15 menit saja, pembeli kerap pindah ke kompetitor.\n\nWebsite adalah etalase resmi yang selalu rapi 24 jam. Pembeli bisa melihat katalog lengkap, mengecek tarif transparan, dan langsung memencet tombol WhatsApp untuk memesan tanpa terdistraksi algoritma atau postingan kompetitor lain.",
    actionTip:
      "Gunakan media sosial sebagai pintu masuk promosi, dan arahkan bio link langsung ke website resmi Anda untuk menutup transaksi.",
  },
  {
    id: "gaptek-kelola-sendiri",
    category: "Kemudahan Operasional",
    question: "Saya dan staf saya gaptek, apakah kami bisa mengelola website ini sendiri?",
    coreObjection:
      "Takut website terbengkalai dan menjadi beban baru karena tidak ada orang teknis di kantor.",
    answer:
      "Bisa, karena kami sengaja tidak membebani Anda dengan dashboard rumit seperti cPanel, basis data SQL, atau baris kode HTML. Seluruh arsitektur website dirancang agar operasional harian berpusat di WhatsApp yang sudah Anda kuasai setiap hari.\n\nJika ada pembaruan harga menu, foto promo bulanan, atau pergantian nomor telepon, Anda cukup mengirimkan pesan ke tim Andalan Tech selama masa pendampingan, atau mengisi tabel formulir sederhana yang kami siapkan. Kami yang mengurus hal teknis di balik layar sehingga Anda bisa fokus melayani pembeli.",
    actionTip:
      "Anda tidak perlu merekrut staf IT khusus hanya untuk menjaga website bisnis tetap aktif dan terawat.",
  },
  {
    id: "kalau-tidak-puas",
    category: "Garansi & Keamanan",
    question: "Bagaimana jika saya tidak puas dengan hasil website yang dibuat?",
    coreObjection:
      "Khawatir uang DP lenyap begitu saja dan hasil akhir tidak sesuai dengan yang dijanjikan.",
    answer:
      "Kami menerapkan dua lapis pengaman yang jelas sejak hari pertama:\n\n1. Pembayaran dibagi bertahap 50% di awal dan 50% saat serah terima. Pelunasan hanya dilakukan setelah Anda menguji langsung website di ponsel Anda dan menyatakan puas.\n2. Pada tahap pratinjau tata letak awal (Hari ke-4 sampai ke-5), jika konsep desain yang kami susun dinilai sama sekali tidak cocok dengan identitas bisnis Anda dan revisi pertama tidak menemukan titik temu, Anda berhak membatalkan kerja sama. Kami akan mengembalikan 50% dari uang muka yang telah Anda bayarkan tanpa perdebatan berbelit.\n\nKami menjaga reputasi jangka panjang dan tidak tertarik menahan pembayaran dari klien yang tidak mendapatkan manfaat nyata.",
    actionTip:
      "Hak pembatalan dan jaminan garansi 30 hari tertulis resmi dalam dokumen kontrak kerja sebelum uang muka ditransfer.",
  },
  {
    id: "kapan-menolak-menjual",
    category: "Kebijakan & Batasan",
    question: "Kapan sebaiknya saya TIDAK menggunakan jasa pembuatan website Andalan Tech?",
    coreObjection:
      "Apakah Andalan Tech menerima semua tawaran proyek asal ada uangnya?",
    isHonestRefusal: true,
    answer:
      "Kami secara terbuka akan menolak menjual jasa kami jika situasi Anda berada dalam salah satu dari tiga kondisi berikut:\n\n1. Anda membutuhkan aplikasi raksasa sekelas Tokopedia, Shopee, atau Traveloka dengan anggaran di bawah belasan juta rupiah. Kami menolak karena anggaran tersebut mustahil menghasilkan sistem yang aman, dan kami menolak memberi janji palsu yang berujung mengecewakan Anda.\n2. Anda menuntut jaminan garansi 'Peringkat 1 Google dalam waktu 7 hari'. Praktik semacam itu biasanya menggunakan teknik spam manipulatif yang akan membuat domain bisnis Anda diblokir permanen oleh Google.\n3. Anda belum memiliki kejelasan produk atau pasar sama sekali dan mengharapkan sebuah website akan mendatangkan uang gaib tanpa upaya promosi nyata. Jika Anda baru mulai mencoba produk pertama, kami menyarankan Anda menggunakan status WhatsApp dan marketplace gratis terlebih dahulu sebelum menginvestasikan dana untuk website.",
    actionTip:
      "Kami lebih memilih menolak calon klien di awal daripada mengambil uang Anda untuk proyek yang dari awal kami tahu tidak realistis.",
  },
  {
    id: "biaya-tersembunyi-perpanjangan",
    category: "Transparansi Biaya",
    question: "Apakah ada biaya siluman atau biaya langganan mendadak di tahun berikutnya?",
    coreObjection:
      "Takut awalnya murah namun di tahun kedua dipaksa membayar biaya perpanjangan fantastis.",
    answer:
      `Tidak ada biaya siluman sama sekali. Skema harga kami terpampang transparan dan dapat Anda periksa kapan saja di halaman paket.\n\nBiaya pembuatan website dibayarkan sekali di awal. Untuk tahun-tahun berikutnya, satu-satunya biaya adalah perpanjangan sewa domain resmi (.com / .id), cloud hosting berkecepatan tinggi, sertifikat keamanan SSL, dan pemantauan server harian. Biayanya mulai dari ${formatIDR(tierById("starter")?.renewalPrice ?? 500000)}/tahun untuk paket Starter dan ${formatIDR(tierById("bisnis")?.renewalPrice ?? 900000)}/tahun untuk paket Bisnis. Tidak ada biaya langganan plugin berbayar atau biaya wajib lainnya.`,
    actionTip:
      "Biaya perpanjangan tahunan sudah dicantumkan dalam lembar penawaran awal dan tidak akan dinaikkan sepihak.",
  },
  {
    id: "kenapa-bukan-wordpress-gratisan",
    category: "Teknologi & Kecepatan",
    question: "Kenapa tidak membuat sendiri pakai WordPress, Wix, atau website builder gratisan?",
    coreObjection:
      "Ada banyak tutorial gratis di internet, apa bedanya hasil buatan Andalan Tech?",
    answer:
      "Jika Anda memiliki waktu luang 40 hingga 60 jam untuk belajar instalasi server, mencari tema yang tidak disusupi skrip iklan, mengonfigurasi puluhan plugin, dan memperbaiki halaman yang rusak setiap kali ada pembaruan versi, membuat sendiri adalah pilihan yang sepenuhnya masuk akal.\n\nNamun kenyataannya, banyak pemilik usaha yang akhirnya menyerah di tengah jalan karena website gratisan menjadi sangat lambat (loading 7–10 detik karena server berbagi), tampilan di layar HP berantakan, atau rentan diretas hacker akibat celah plugin lawas. Andalan Tech membangun website dengan arsitektur kode bersih Next.js yang membuka halaman di bawah 1 detik, aman dari celah keamanan umum, dan langsung siap pakai.",
    actionTip:
      "Kecepatan website berdampak langsung ke penjualan: riset membuktikan pengunjung meninggalkan situs yang membutuhkan waktu muat lebih dari 3 detik.",
  },
  {
    id: "domain-dan-hosting-milik-siapa",
    category: "Kepemilikan Aset",
    question: "Apakah nama domain dan kode website nantinya menjadi hak milik saya sepenuhnya?",
    coreObjection:
      "Takut disandera atau dipersulit pihak developer jika kelak ingin pindah vendor.",
    answer:
      "Ya, seluruh aset website 100% adalah hak milik bisnis Anda. Nama domain (.com atau .id) didaftarkan dengan menggunakan identitas nama atau perusahaan Anda sendiri sebagai pemilik sah.\n\nJika di masa depan bisnis Anda berkembang besar dan Anda memutuskan untuk mengelola infrastruktur secara mandiri bersama tim internal, kami akan memberikan akses penuh ke seluruh repositori kode sumber (source code) dan otorisasi transfer domain tanpa biaya tebusan atau denda pemutusan apa pun.",
    actionTip:
      "Kepemilikan aset digital adalah hak mutlak klien. Jangan pernah menyewa jasa pembuatan website yang menolak memberikan kepemilikan domain atas nama Anda.",
  },
  {
    id: "revisi-dan-ganti-konten",
    category: "Layanan Pasca-Jual",
    question: "Berapa kali batas revisi dan bagaimana jika bulan depan harga produk saya berubah?",
    coreObjection:
      "Takut langsung dikenakan biaya mahal tiap kali butuh penggantian foto atau perbaikan salah ketik.",
    answer:
      "Selama masa pengerjaan 14 hari, revisi tidak kami batasi dengan angka kaku selama masih berada dalam koridor ruang lingkup paket yang disepakati (misalnya perubahan tata letak teks, penggantian gambar, atau perbaikan detail informasi).\n\nSetelah website resmi diluncurkan, kami memberikan masa garansi dan pendampingan gratis selama 30 hari penuh. Selama periode ini, perbaikan bug teknis, koreksi salah ketik, penambahan varian menu baru, atau perubahan nomor WhatsApp dapat diajukan kapan saja tanpa biaya tambahan.",
    actionTip:
      "Kami menyediakan jalur koordinasi WhatsApp khusus agar setiap perbaikan minor dapat selesai dalam tempo 1 hari kerja.",
  },
];
