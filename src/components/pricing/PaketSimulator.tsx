"use client";

import { useMemo, useState } from "react";
import { Info, MessageCircle } from "lucide-react";
import { PACKAGE_TIERS, formatIDR } from "@/lib/pricing";
import { waLink } from "@/lib/demo/wa";

type NeedId =
  | "katalog"
  | "booking"
  | "multibahasa"
  | "halaman"
  | "konten";

type NeedOption = {
  id: NeedId;
  label: string;
  note: string;
  delta: number;
};

const starter = PACKAGE_TIERS.find((tier) => tier.id === "starter");
const bisnis = PACKAGE_TIERS.find((tier) => tier.id === "bisnis");

const BASE_PRICE = starter?.firstPrice ?? 1500000;

const NEEDS: NeedOption[] = [
  {
    id: "katalog",
    label: "Katalog produk",
    note: "Grid produk atau layanan dengan filter kategori.",
    delta: (bisnis?.firstPrice ?? 3500000) - BASE_PRICE,
  },
  {
    id: "booking",
    label: "Booking / reservasi",
    note: "Form jadwal, pilihan layanan, dan konfirmasi WhatsApp.",
    delta: 2500000,
  },
  {
    id: "multibahasa",
    label: "Multi-bahasa",
    note: "Versi Indonesia dan Inggris untuk satu halaman.",
    delta: 1500000,
  },
  {
    id: "halaman",
    label: "Halaman tambahan",
    note: "Tiga halaman konten baru di luar paket dasar.",
    delta: 1250000,
  },
  {
    id: "konten",
    label: "Tulis konten",
    note: "Kami bantu susun teks halaman dari bahan Anda.",
    delta: 750000,
  },
];

export function PaketSimulator() {
  const [selected, setSelected] = useState<NeedId[]>([]);

  const activeNeeds = useMemo(
    () => NEEDS.filter((need) => selected.includes(need.id)),
    [selected],
  );

  const total =
    BASE_PRICE + activeNeeds.reduce((sum, need) => sum + need.delta, 0);

  const toggleNeed = (id: NeedId) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const waMessage = [
    "Halo Andalan Tech, saya sudah mencoba simulasi paket.",
    `Paket dasar: Starter (${formatIDR(BASE_PRICE)})`,
    "Kebutuhan tambahan:",
    activeNeeds.length > 0
      ? activeNeeds
          .map((need) => `- ${need.label} (+${formatIDR(need.delta)})`)
          .join("\n")
      : "- Belum ada tambahan",
    `Total estimasi: ${formatIDR(total)}`,
    "Ini estimasi, bukan penawaran. Mohon dibantu cek kebutuhan sebenarnya.",
  ].join("\n");

  return (
    <section id="simulasi-paket" className="mt-20 scroll-mt-24">
      <div className="mx-auto max-w-2xl text-center">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Simulasi paket
        </div>
        <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
          Apa yang membuat harga naik?
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Nyalakan kebutuhan yang benar-benar Anda perlukan. Setiap tambahan
          punya harga sendiri, jadi Anda bisa melihat bagian mana yang
          membuat biaya bertambah.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div className="rounded-xl border border-border bg-card p-5 shadow-xs sm:p-6">
          <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
            <div>
              <div className="text-base font-semibold text-foreground">
                Paket dasar
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Landing page satu halaman + tombol WhatsApp.
              </p>
            </div>
            <div className="shrink-0 text-base font-semibold tabular-nums text-foreground">
              {formatIDR(BASE_PRICE)}
            </div>
          </div>

          <div className="divide-y divide-border">
            {NEEDS.map((need) => {
              const isActive = selected.includes(need.id);
              return (
                <button
                  key={need.id}
                  type="button"
                  role="switch"
                  aria-checked={isActive}
                  onClick={() => toggleNeed(need.id)}
                  className="group flex w-full flex-col gap-2 py-4 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <span className="min-w-0">
                    <span className="block text-base font-semibold text-foreground">
                      {need.label}
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                      {need.note}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center justify-between gap-3 pt-0.5 sm:justify-end">
                    <span className="text-sm font-medium tabular-nums text-foreground">
                      + {formatIDR(need.delta)}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative h-6 w-11 rounded-full border transition-colors ${
                        isActive
                          ? "border-primary bg-primary"
                          : "border-neutral-300 bg-neutral-200 group-hover:bg-neutral-300"
                      }`}>
                      <span
                        className={`absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                          isActive ? "translate-x-5.5" : "translate-x-1"
                        }`}
                      />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="rounded-xl border border-border bg-card p-5 shadow-xs sm:p-6">
          <h3 className="text-base font-semibold text-foreground">
            Rincian estimasi
          </h3>

          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-foreground">Landing page (Starter)</dt>
              <dd className="shrink-0 font-medium tabular-nums text-foreground">
                {formatIDR(BASE_PRICE)}
              </dd>
            </div>
            {activeNeeds.map((need) => (
              <div
                key={need.id}
                className="flex items-baseline justify-between gap-4">
                <dt className="text-foreground">{need.label}</dt>
                <dd className="shrink-0 font-medium tabular-nums text-foreground">
                  + {formatIDR(need.delta)}
                </dd>
              </div>
            ))}
          </dl>

          {activeNeeds.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-border bg-muted/40 px-3 py-2.5 text-sm leading-relaxed text-muted-foreground">
              Belum ada tambahan. Total di bawah masih harga paket dasar.
            </p>
          ) : null}

          <div className="mt-5 border-t border-border pt-5">
            <div className="text-sm text-muted-foreground">Total estimasi</div>
            <div className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-foreground sm:text-4xl">
              {formatIDR(total)}
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-accent/40 bg-accent/10 px-3 py-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A8530F]" />
            <p className="text-sm leading-relaxed text-foreground">
              Ini estimasi, bukan penawaran. Harga final ditentukan setelah
              brief dan pengecekan kebutuhan.
            </p>
          </div>

          <a
            href={waLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <MessageCircle className="h-4 w-4" />
            Kirim pilihan via WhatsApp
          </a>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Pesan berisi paket dasar dan kebutuhan yang Anda nyalakan.
          </p>
        </aside>
      </div>
    </section>
  );
}
