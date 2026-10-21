"use client";

import { useMemo, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw, Share2, AlertCircle } from "lucide-react";
import type { DemoItem } from "@/lib/demo/types";
import {
  matchDemos,
  STEP_USAHA_OPTIONS,
  STEP_BUTUH_OPTIONS,
  STEP_TEMPAT_OPTIONS,
} from "@/lib/demo/match";
import { getDemoFit } from "@/lib/demo/fits";
import { formatIDR, tierBadgeClass, tierById } from "@/lib/pricing";

interface DemoMatcherProps {
  items: DemoItem[];
}

export function DemoMatcher({ items }: DemoMatcherProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const currentUsaha = searchParams.get("usaha") || "";
  const currentButuh = searchParams.get("butuh") || "";
  const currentTempat = searchParams.get("tempat") || "";

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (params.get(key) === value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      const qs = params.toString();
      const nextUrl = qs ? `${pathname}?${qs}` : pathname;
      router.replace(nextUrl, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  const resetAll = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("usaha");
    params.delete("butuh");
    params.delete("tempat");
    const qs = params.toString();
    const nextUrl = qs ? `${pathname}?${qs}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [searchParams, pathname, router]);

  const isComplete = Boolean(currentUsaha && currentButuh && currentTempat);

  const matchResults = useMemo(() => {
    if (!isComplete) return [];
    return matchDemos(items, {
      usaha: currentUsaha,
      butuh: currentButuh,
      tempat: currentTempat,
    });
  }, [items, isComplete, currentUsaha, currentButuh, currentTempat]);

  const copyShareLink = useCallback(() => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      alert("Tautan hasil pencocokan berhasil disalin ke clipboard!");
    }
  }, []);

  return (
    <section
      aria-label="Pencocok Demo Berdasarkan Kebutuhan"
      className="mb-14 rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm md:p-8">
      {/* Header Matcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-800">
            <span>Pencocok Cepat</span>
            <span className="text-neutral-400">•</span>
            <span className="text-neutral-600 font-normal">
              Pencocokan berdasarkan kata kunci, bukan AI.
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Bingung pilih dari 62 demo? Cocokkan dalam 3 langkah.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600">
            Jawab tiga pertanyaan di bawah. Kami pilihkan 3 contoh website paling mendekati
            kebutuhan usahamu beserta alasannya.
          </p>
        </div>

        {(currentUsaha || currentButuh || currentTempat) && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900">
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset pilihan</span>
          </button>
        )}
      </div>

      {/* 3 Steps Container */}
      <div className="mt-8 space-y-6">
        {/* Langkah 1: Jenis Usaha */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-neutral-900">
              Langkah 1: Apa jenis usaha Anda?
            </label>
            {currentUsaha && (
              <span className="text-xs font-medium text-emerald-700 flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> Terpilih
              </span>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {STEP_USAHA_OPTIONS.map((opt) => {
              const active = currentUsaha === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateParam("usaha", opt.id)}
                  aria-pressed={active}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                    active
                      ? "bg-neutral-900 text-white shadow-xs"
                      : "border border-neutral-300 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                  }`}>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Langkah 2: Kebutuhan Utama */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-neutral-900">
              Langkah 2: Apa yang paling Anda butuhkan dari website?
            </label>
            {currentButuh && (
              <span className="text-xs font-medium text-emerald-700 flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> Terpilih
              </span>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {STEP_BUTUH_OPTIONS.map((opt) => {
              const active = currentButuh === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateParam("butuh", opt.id)}
                  aria-pressed={active}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                    active
                      ? "bg-neutral-900 text-white shadow-xs"
                      : "border border-neutral-300 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                  }`}>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Langkah 3: Model Operasional / Tempat */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-neutral-900">
              Langkah 3: Di mana atau bagaimana usahamu beroperasi?
            </label>
            {currentTempat && (
              <span className="text-xs font-medium text-emerald-700 flex items-center gap-1">
                <Check className="h-3.5 w-3.5" /> Terpilih
              </span>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {STEP_TEMPAT_OPTIONS.map((opt) => {
              const active = currentTempat === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateParam("tempat", opt.id)}
                  aria-pressed={active}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                    active
                      ? "bg-neutral-900 text-white shadow-xs"
                      : "border border-neutral-300 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                  }`}>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Status atau Hasil Pencocokan */}
      <div className="mt-8 border-t border-neutral-200 pt-6">
        {!isComplete ? (
          <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
            <p>
              Pilih ketiga langkah di atas untuk memunculkan 3 rekomendasi demo yang paling pas.
              Jawaban Anda otomatis tersimpan di alamat URL sehingga tautan ini dapat Anda bagikan
              ke rekan atau tim via WhatsApp.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-neutral-900">
                  3 Rekomendasi Demo Paling Cocok
                </h3>
                <p className="text-xs text-neutral-600">
                  Hasil pencocokan kata kunci berdasarkan pilihan Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={copyShareLink}
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 shadow-2xs hover:bg-neutral-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900">
                <Share2 className="h-3.5 w-3.5" />
                <span>Salin tautan pilihan ini</span>
              </button>
            </div>

            {/* 3 Demo Cards */}
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {matchResults.map(({ demo, reason }) => {
                const tier = tierById(demo.package);
                const fit = getDemoFit(demo);

                return (
                  <div
                    key={demo.slug}
                    className="flex flex-col rounded-2xl border border-neutral-300 bg-white shadow-sm overflow-hidden transition-all hover:border-neutral-400 hover:shadow-md">
                    {/* Preview Image */}
                    <div
                      className={`relative h-36 overflow-hidden border-b border-neutral-200 bg-linear-to-br ${demo.accentBg}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/demo/preview/${demo.slug}.webp`}
                        alt={`Pratinjau ${demo.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      {/* Eyebrow + Tier */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-semibold uppercase tracking-wider text-neutral-500">
                          {demo.niche}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border ${tierBadgeClass(
                            demo.package
                          )}`}>
                          {demo.package}
                        </span>
                      </div>

                      <h4 className="mt-2 text-lg font-bold text-neutral-900">
                        {demo.name}
                      </h4>

                      {tier && (
                        <p className="mt-1 text-xs text-neutral-600">
                          Mulai {formatIDR(tier.firstPrice)}
                        </p>
                      )}

                      {/* Alasan Pencocokan */}
                      <div className="mt-3 rounded-lg border border-neutral-200 bg-neutral-100 p-2.5 text-xs leading-relaxed text-neutral-800">
                        <strong className="font-semibold text-neutral-900">Alasan: </strong>
                        {reason}
                      </div>

                      {/* Label Cocok / Sebaiknya Tidak */}
                      <div className="mt-4 space-y-2.5 border-t border-neutral-100 pt-3 text-xs">
                        <div>
                          <span className="font-semibold text-neutral-900 block">
                            Cocok untuk:
                          </span>
                          <ul className="mt-1 space-y-1 text-neutral-600">
                            {fit.good.slice(0, 2).map((item, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-neutral-400 select-none">•</span>
                                <span className="leading-snug">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span className="font-semibold text-neutral-700 block">
                            Sebaiknya tidak untuk:
                          </span>
                          <ul className="mt-1 space-y-1 text-neutral-500">
                            {fit.notFor.slice(0, 2).map((item, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-neutral-400 select-none">•</span>
                                <span className="leading-snug">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Action */}
                      <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between">
                        <Link
                          href={`/demo/${demo.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 hover:underline">
                          Buka demo <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
