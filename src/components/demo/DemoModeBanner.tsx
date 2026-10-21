"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, FlaskConical } from "lucide-react";
import { useDemoMode } from "@/components/demo/DemoSandboxProvider";
import { WaButton } from "@/components/WaButton";

const createDemoCode = () =>
  `ORD-LATIHAN-${Math.floor(1000 + Math.random() * 9000)}`;

export function DemoModeBanner() {
  const { demoMode, setDemoMode } = useDemoMode();
  const [successCode, setSuccessCode] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!demoMode) return;

    const interceptSubmit = (event: Event) => {
      if (!(event.target instanceof HTMLFormElement)) return;

      event.preventDefault();
      event.stopPropagation();
      setSuccessCode(createDemoCode());
    };

    // Tombol submit di dalam form bisa tertahan validasi HTML5 (field wajib
    // kosong / format tanggal), sehingga event "submit" tidak pernah terbit.
    // Di mode latihan kita hentikan kliknya lebih dulu agar kode dummy selalu
    // muncul tanpa memaksa pengunjung mengisi formulir contoh.
    const interceptClick = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest("form button[type=\"submit\"], form input[type=\"submit\"]");
      if (!button) return;

      event.preventDefault();
      event.stopPropagation();
      setSuccessCode(createDemoCode());
    };

    document.addEventListener("submit", interceptSubmit, true);
    document.addEventListener("click", interceptClick, true);
    return () => {
      document.removeEventListener("submit", interceptSubmit, true);
      document.removeEventListener("click", interceptClick, true);
    };
  }, [demoMode]);

  useEffect(() => {
    if (!successCode) return;

    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSuccessCode(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [successCode]);

  return (
    <>
      <div className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5">
          <button
            type="button"
            role="switch"
            aria-checked={demoMode}
            onClick={() => {
              setDemoMode(!demoMode);
              setSuccessCode(null);
            }}
            className="group inline-flex min-h-11 items-center gap-3 rounded-md py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2">
            <span
              aria-hidden="true"
              className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${
                demoMode
                  ? "border-amber-700 bg-amber-600"
                  : "border-neutral-300 bg-neutral-200 group-hover:bg-neutral-300"
              }`}>
              <span
                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                  demoMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </span>
            <span>
              <span className="block text-base font-semibold text-neutral-900">
                Mode coba sebagai pelanggan
              </span>
              <span className="block text-sm text-neutral-600">
                Isi formulir demo tanpa mengirim data ke mana pun.
              </span>
            </span>
          </button>

          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
              demoMode
                ? "border-amber-300 bg-amber-100 text-amber-950"
                : "border-neutral-300 bg-neutral-100 text-neutral-700"
            }`}>
            {demoMode ? "Aktif" : "Mati"}
          </span>
        </div>
      </div>

      {demoMode ? (
        <div role="status" className="border-b border-amber-300 bg-amber-50 px-4 py-3">
          <div className="container mx-auto flex max-w-6xl items-start gap-3">
            <FlaskConical
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-800"
              aria-hidden="true"
            />
            <p className="max-w-[75ch] text-base leading-relaxed text-amber-950">
              <strong>Mode latihan — tidak ada data yang dikirim.</strong> CTA
              harga dan WhatsApp disembunyikan. Formulir demo akan menampilkan
              kode pesanan contoh tanpa memanggil backend.
            </p>
          </div>
        </div>
      ) : null}

      {demoMode && successCode ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-neutral-950/60 p-4 sm:items-center"
          onClick={() => setSuccessCode(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-success-title"
            className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}>
            <CheckCircle2
              className="h-8 w-8 text-emerald-700"
              aria-hidden="true"
            />
            <h2
              id="demo-success-title"
              className="mt-4 text-xl font-bold text-neutral-900">
              Formulir latihan terkirim
            </h2>
            <p className="mt-2 text-base leading-relaxed text-neutral-700">
              Ini tampilan sukses yang akan dilihat pelanggan. Tidak ada pesanan
              yang masuk ke server, WhatsApp, atau email.
            </p>

            <div className="mt-5 rounded-lg border border-neutral-300 bg-neutral-50 px-4 py-3">
              <p className="text-sm text-neutral-600">
                Kode pesanan latihan (dummy)
              </p>
              <p className="mt-1 font-mono text-lg font-bold tracking-wide text-neutral-900">
                {successCode}
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Matikan switch mode latihan untuk kembali ke tampilan demo normal.
            </p>

            <button
              ref={closeRef}
              type="button"
              onClick={() => setSuccessCode(null)}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2">
              Tutup pratinjau
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

type DemoAgencyBandProps = {
  firstPrice: string;
  renewalPrice: string;
};

export function DemoAgencyBand({
  firstPrice,
  renewalPrice,
}: DemoAgencyBandProps) {
  const { demoMode } = useDemoMode();

  if (demoMode) return null;

  return (
    <div className="border-t border-neutral-200 bg-neutral-900 px-4 py-3 text-white">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 text-center text-xs sm:flex-row sm:text-left sm:text-sm">
        <p className="text-neutral-300">
          Suka tampilan ini? Website seperti ini mulai {firstPrice}{" "}
          (perpanjangan {renewalPrice}/tahun) ·{" "}
          <Link
            href="/paket"
            className="font-medium underline hover:text-white">
            Lihat paket
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/paket"
            className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20">
            Lihat Paket
          </Link>
          <WaButton message="Halo, saya suka tampilan demo ini dan ingin pesan website serupa">
            WhatsApp
          </WaButton>
        </div>
      </div>
    </div>
  );
}
