export interface DemoNote {
  x: number;
  y: number;
  label: string;
  why: string;
}

export const demoNotes: Record<string, DemoNote[]> = {
  restoran: [
    {
      x: 22,
      y: 24,
      label: "Tombol pesan di layar pertama",
      why: "Orang yang datang dari Instagram biasanya sudah tahu mau makan apa. Tombol pesan ditaruh di depan supaya tidak perlu mencari menu dulu.",
    },
    {
      x: 50,
      y: 44,
      label: "Harga terbuka di kartu menu",
      why: "Pertanyaan pertama di WhatsApp hampir selalu harga. Menuliskannya menghemat satu balasan dan menyaring pembeli yang tepat.",
    },
    {
      x: 78,
      y: 52,
      label: "Pesan per menu, bukan satu tombol umum",
      why: "Pesanan yang menyebut nama menu lebih cepat diproses. Pelanggan tidak perlu mengetik ulang pesanannya.",
    },
    {
      x: 32,
      y: 82,
      label: "Alamat dan jam buka di bagian bawah",
      why: "Dua pertanyaan yang paling sering masuk adalah lokasi dan jam buka. Keduanya bisa dijawab tanpa membuka chat.",
    },
  ],
  klinik: [
    {
      x: 24,
      y: 24,
      label: "Janji temu jadi aksi pertama",
      why: "Pasien biasanya datang untuk satu hal: dapat jadwal. Karena itu tombol janji ditempatkan sebelum daftar layanan.",
    },
    {
      x: 50,
      y: 42,
      label: "Nama layanan memakai bahasa pasien",
      why: "Orang mencari perawatan gigi, bukan istilah medis yang panjang. Judul layanan mengikuti kata yang mereka pakai.",
    },
    {
      x: 50,
      y: 64,
      label: "Jadwal dokter ditulis lengkap",
      why: "Pertanyaan dokter A hari apa memenuhi chat. Jadwal ditampilkan terang supaya pasien bisa memilih sendiri.",
    },
    {
      x: 30,
      y: 84,
      label: "Satu nomor untuk semua janji",
      why: "Satu kanal mengurangi risiko pesan terlewat. Nomor yang sama dipakai di hero, layanan, dan kontak.",
    },
  ],
  toko: [
    {
      x: 26,
      y: 24,
      label: "Dua jalur untuk dua niat",
      why: "Ada pengunjung yang ingin melihat katalog, ada yang langsung bertanya. Dua tombol di awal melayani keduanya tanpa memaksa satu alur.",
    },
    {
      x: 50,
      y: 40,
      label: "Filter kategori di atas katalog",
      why: "Delapan produk masih bisa dipindai. Filter disiapkan supaya pola yang sama tetap nyaman saat produk bertambah.",
    },
    {
      x: 76,
      y: 56,
      label: "Harga dan tombol beli menyatu",
      why: "Keputusan beli terjadi saat harga terlihat. Menaruh tombol di kartu yang sama menghapus satu langkah menuju chat.",
    },
    {
      x: 32,
      y: 84,
      label: "Pintu tanya sebelum beli",
      why: "Tidak semua orang siap checkout. Blok kontak memberi ruang untuk bertanya ukuran atau stok tanpa merasa ditekan.",
    },
  ],
  jasa: [
    {
      x: 24,
      y: 24,
      label: "Konsultasi, bukan beli langsung",
      why: "Jasa personal brand sulit dinilai dari daftar harga. Percakapan awal lebih masuk akal daripada tombol beli.",
    },
    {
      x: 50,
      y: 40,
      label: "Enam layanan, bukan dua puluh",
      why: "Terlalu banyak pilihan membuat calon klien menunda. Enam layanan mewakili pekerjaan yang benar-benar dikerjakan.",
    },
    {
      x: 50,
      y: 62,
      label: "Portofolio diberi konteks",
      why: "Gambar saja tidak menjelaskan hasil. Tiap karya menyebut masalah, proses, dan keputusan yang diambil.",
    },
    {
      x: 30,
      y: 84,
      label: "Konsultasi gratis, tanpa formulir panjang",
      why: "Formulir panjang memfilter terlalu awal. Chat singkat lebih rendah hambatannya untuk percakapan pertama.",
    },
  ],
  properti: [
    {
      x: 26,
      y: 24,
      label: "Konsultasi sebagai aksi utama",
      why: "Membeli properti bukan keputusan satu klik. Tombol konsultasi membuka percakapan dengan agen lebih dulu.",
    },
    {
      x: 50,
      y: 40,
      label: "Harga dan cicilan di kartu listing",
      why: "Calon pembeli menyaring dari angka. Menampilkan cicilan membantu mereka menilai keterjangkauan tanpa bertanya.",
    },
    {
      x: 50,
      y: 60,
      label: "Legalitas diulang di beberapa titik",
      why: "Kekhawatiran terbesar adalah sertifikat. Pesan legalitas muncul di hero dan dekat listing, bukan hanya di footer.",
    },
    {
      x: 30,
      y: 82,
      label: "Jadwal survei lewat WhatsApp",
      why: "Langkah setelah melihat listing adalah melihat lokasi. Tombol survei langsung menyiapkan pesan yang relevan.",
    },
  ],
  bengkel: [
    {
      x: 24,
      y: 24,
      label: "Booking sebelum daftar harga",
      why: "Bengkel sering penuh. Pengunjung perlu tahu bisa dapat slot sebelum membandingkan biaya.",
    },
    {
      x: 50,
      y: 40,
      label: "Harga mulai dari dan durasi",
      why: "Estimasi jujur lebih berguna daripada hubungi kami. Durasi membantu pelanggan mengatur waktu tunggu.",
    },
    {
      x: 50,
      y: 58,
      label: "Harga promo disandingkan harga asli",
      why: "Diskon hanya berarti jika pembandingnya terlihat. Harga asli ditampilkan agar klaim hemat bisa diperiksa.",
    },
    {
      x: 32,
      y: 84,
      label: "Form yang menyusun pesan WhatsApp",
      why: "Pelanggan cukup memilih paket dan mengisi kendaraan. Pesan yang masuk sudah lengkap, mengurangi bolak-balik.",
    },
  ],
};
