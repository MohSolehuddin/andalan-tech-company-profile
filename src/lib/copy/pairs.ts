export interface CopyPair {
  id: string;
  before: string;
  after: string;
  why: string;
}

export const copyPairs: CopyPair[] = [
  {
    id: "pembuka",
    before:
      "Solusi digital terintegrasi untuk mengakselerasi pertumbuhan bisnis Anda.",
    after:
      "Warung Anda buka 24 jam di internet, pesanan masuk lewat WhatsApp.",
    why: "Kalimat pertama harus menjawab apa yang berubah bagi pemilik usaha, bukan menjelaskan teknologi yang dipakai.",
  },
  {
    id: "pengalaman",
    before:
      "Kami menghadirkan pengalaman omnichannel yang mulus bagi pelanggan Anda.",
    after:
      "Pelanggan bisa lihat menu, tanya harga, lalu pesan dari HP. Tidak perlu unduh aplikasi.",
    why: "Kata omnichannel tidak membantu pembeli. Menyebut langkah nyata membuat batas pekerjaan jadi jelas.",
  },
  {
    id: "konversi",
    before:
      "Optimalkan funnel konversi dengan arsitektur konten berbasis data.",
    after:
      "Halaman depan langsung menjelaskan: Anda jual apa, di mana, dan cara memesan.",
    why: "Tiga pertanyaan itu yang biasanya membuat orang menutup halaman. Jawaban di awal mengurangi kebingungan.",
  },
  {
    id: "operasional",
    before:
      "Leverage sinergi ekosistem digital untuk skalabilitas bisnis jangka panjang.",
    after:
      "Satu halaman memuat jam buka, alamat, harga, dan tombol chat. Staf tidak perlu menjawab pertanyaan yang sama.",
    why: "Manfaat harus terasa di pekerjaan harian. Contoh konkret lebih mudah dipercaya daripada janji pertumbuhan.",
  },
  {
    id: "penemuan",
    before:
      "Tingkatkan brand awareness melalui strategi multichannel yang terukur.",
    after:
      "Saat orang mencari nama usaha Anda di Google, mereka menemukan alamat dan nomor WhatsApp yang benar.",
    why: "Brand awareness sering terdengar abstrak. Hasil yang bisa dicek sendiri membuat klaim lebih jujur.",
  },
];
