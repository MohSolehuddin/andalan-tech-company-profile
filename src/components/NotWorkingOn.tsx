import { X } from "lucide-react";

const LIMITS = [
  {
    title: "Tidak menerima bikin mirip Tokopedia",
    detail:
      "Kami tidak menyalin tampilan, alur, atau merek platform lain. Yang dibangun adalah website milik Anda sendiri dengan kebutuhan yang sudah disepakati.",
  },
  {
    title: "Tidak janji peringkat 1 Google dalam seminggu",
    detail:
      "SEO adalah kerja bertahap. Kami merapikan dasar teknis dan konten, tetapi tidak menjual janji peringkat yang tidak bisa dikendalikan siapa pun.",
  },
  {
    title: "Tidak mulai tanpa konten dari klien",
    detail:
      "Teks, foto, dan informasi dasar perlu tersedia atau disiapkan bersama. Tanpa itu, desain hanya menjadi tampilan kosong yang tidak menjual.",
  },
  {
    title: "Tidak terima DP tanpa kontrak",
    detail:
      "Setiap proyek dimulai dengan lingkup, harga, dan tenggat yang tertulis. DP dibayar setelah kontrak disepakati, bukan sebelumnya.",
  },
];

const NotWorkingOn = () => {
  return (
    <section
      id="batasan"
      className="border-y border-neutral-200 bg-neutral-50 px-4 py-20">
      <div className="container mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#A8530F]">
            Batasan kerja
          </p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-900 md:text-4xl">
            Yang tidak kami kerjakan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-700">
            Empat hal ini cukup sering diminta. Kami menuliskannya di depan
            supaya ekspektasi jelas sejak awal, bukan setelah proyek berjalan.
          </p>
        </div>

        <ul className="mt-10 divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white">
          {LIMITS.map((item) => (
            <li key={item.title} className="flex gap-4 px-5 py-5 sm:px-6">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-neutral-700">
                <X className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-1 max-w-[70ch] text-base leading-relaxed text-neutral-700">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default NotWorkingOn;
