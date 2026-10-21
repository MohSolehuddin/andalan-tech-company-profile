"use client";

import { useState } from "react";
import { copyPairs } from "@/lib/copy/pairs";

export default function CopyToggle() {
  const [warungIds, setWarungIds] = useState<Record<string, boolean>>({});

  const showWarung = (id: string) =>
    setWarungIds((current) => ({ ...current, [id]: true }));

  const showStartup = (id: string) =>
    setWarungIds((current) => ({ ...current, [id]: false }));

  return (
    <section id="copy" className="bg-background px-4 py-20">
      <div className="container mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A8530F]">
            Copy sebelum / sesudah
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Kalimat yang sama, dua bahasa
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            Ini bukan contoh iklan. Ini contoh keputusan kata yang kami ambil
            saat menulis halaman bisnis Anda. Pilih gaya bahasanya per baris.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {copyPairs.map((pair, index) => {
            const isWarung = warungIds[pair.id] === true;

            return (
              <article
                key={pair.id}
                className="rounded-xl border border-border bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Contoh {index + 1}
                  </span>
                  <div
                    role="group"
                    aria-label={`Gaya bahasa contoh ${index + 1}`}
                    className="inline-flex rounded-lg border border-border bg-muted p-1">
                    <button
                      type="button"
                      aria-pressed={!isWarung}
                      onClick={() => showStartup(pair.id)}
                      className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] ${
                        !isWarung
                          ? "bg-white text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}>
                      Startup
                    </button>
                    <button
                      type="button"
                      aria-pressed={isWarung}
                      onClick={() => showWarung(pair.id)}
                      className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] ${
                        isWarung
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}>
                      Warung
                    </button>
                  </div>
                </div>

                <p
                  aria-live="polite"
                  className={`mt-4 max-w-[75ch] text-base leading-relaxed ${
                    isWarung ? "text-foreground" : "text-neutral-700"
                  }`}>
                  {isWarung ? pair.after : pair.before}
                </p>
                <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-muted-foreground">
                  {pair.why}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
