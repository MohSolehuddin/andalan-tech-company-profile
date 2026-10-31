import Link from "next/link";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { liveDemoBase, liveDemoUrl, liveDemos } from "@/lib/demo/live";

/**
 * Band "demo hidup": 12 demo proyek vertikal dari Andalan Go Kit.
 * Beda dari katalog statis di bawah — di sini pengunjung mengisi formulir
 * dan menerima kode + rincian biaya seperti pelanggan sungguhan.
 *
 * Tidak dirender kalau NEXT_PUBLIC_DEMO_BASE kosong (menghindari tautan mati).
 */
export function LiveDemoBand() {
  const base = liveDemoBase();
  if (!base) return null;

  return (
    <section className="mb-14 overflow-hidden rounded-2xl bg-neutral-950 text-white">
      <div className="border-b border-white/10 px-6 py-7 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F58220]/40 bg-[#F58220]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#F9B072]">
              <MousePointerClick className="h-3.5 w-3.5" aria-hidden />
              Demo hidup — bisa diisi
            </span>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              12 demo yang menghitung, bukan cuma dipandang
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-400">
              Isi formulirnya seperti pelanggan, lalu lihat kode pesanan dan
              rincian biaya yang keluar. Tiap demo punya tampilan dan alur sendiri.
            </p>
          </div>
          <Link
            href={base}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220]">
            Buka katalog lengkap
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {liveDemos.map((demo) => {
          const url = liveDemoUrl(demo.slug);
          if (!url) return null;
          return (
            <li key={demo.slug} className="bg-neutral-950">
              <Link
                href={url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col gap-2 p-6 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F58220]">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                  {demo.vertical} · {demo.signature}
                </span>
                <span className="flex items-start justify-between gap-3">
                  <span className="text-base font-semibold leading-snug text-white">
                    {demo.name}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500 transition-colors group-hover:text-[#F58220]"
                    aria-hidden
                  />
                </span>
                <span className="text-sm leading-relaxed text-neutral-400">
                  {demo.flow}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
