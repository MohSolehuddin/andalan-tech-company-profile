"use client";

import { useState } from "react";
import type { ProductionNote } from "@/lib/demo/production-notes";
import { Clock, ShieldAlert, Zap, ArrowRight, Check, X } from "lucide-react";
import Link from "next/link";

interface ComparisonSliderProps {
  note: ProductionNote;
}

export function ComparisonSlider({ note }: ComparisonSliderProps) {
  const [sliderPos, setSliderPos] = useState<number>(50);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
      {/* Header Info */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {note.niche}
          </span>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {note.title}
          </h2>
        </div>
        <Link
          href={note.demoUrl}
          className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-primary transition-colors hover:text-[#A8530F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-center">
          Buka demo {note.slug}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {note.subtitle}
      </p>

      {/* Internal Disclaimer Badge */}
      <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-border bg-muted/60 p-3 text-xs leading-relaxed text-foreground/80">
        <span className="font-semibold text-foreground shrink-0">Status:</span>
        <span>{note.internalDisclaimer}</span>
      </div>

      {/* Slider Controls Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Posisi Bandingkan:
          </span>
          <span className="font-mono text-xs font-bold text-foreground">
            {sliderPos}%
          </span>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSliderPos(100)}
            aria-pressed={sliderPos === 100}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              sliderPos === 100
                ? "bg-muted font-bold text-foreground ring-1 ring-border"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            }`}>
            Hanya Sebelum (v1)
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(50)}
            aria-pressed={sliderPos === 50}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              sliderPos === 50
                ? "bg-primary text-primary-foreground font-semibold"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            }`}>
            Bandingkan (50:50)
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(0)}
            aria-pressed={sliderPos === 0}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              sliderPos === 0
                ? "bg-muted font-bold text-foreground ring-1 ring-border"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            }`}>
            Hanya Sesudah (v2)
          </button>
        </div>
      </div>

      {/* Interactive Visual Comparison Stage */}
      <div className="relative mt-6 overflow-hidden rounded-xl border border-border bg-muted/40 select-none">
        {/* Layer 2: Versi Akhir (Sesudah / After) - Always underlying */}
        <div className="w-full bg-white p-5 sm:p-7">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Check className="h-3.5 w-3.5" />
              {note.after.label}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700">
              <Zap className="h-3.5 w-3.5" />
              {note.after.mockup.loadTimeEstimate}
            </span>
          </div>

          <div className="mt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A8530F]">
              {note.after.mockup.badgeText}
            </span>
            <h3 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
              {note.after.mockup.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {note.after.mockup.subheadline}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-border bg-muted/30 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Struktur Informasi Versi 2:
            </div>
            <ul className="mt-2 space-y-1.5">
              {note.after.mockup.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs leading-relaxed text-foreground">
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Layer 1: Versi Awal (Sebelum / Before) - Clipped on top */}
        <div
          className="absolute inset-0 z-10 w-full bg-neutral-900 p-5 text-white sm:p-7 pointer-events-none"
          style={{
            clipPath: `inset(0 calc(100% - ${sliderPos}%) 0 0)`,
          }}>
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-950 px-3 py-1 text-xs font-semibold text-rose-300 ring-1 ring-rose-800">
              <X className="h-3.5 w-3.5" />
              {note.before.label}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-rose-400">
              <Clock className="h-3.5 w-3.5" />
              {note.before.mockup.loadTimeEstimate}
            </span>
          </div>

          <div className="mt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              {note.before.mockup.badgeText}
            </span>
            <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
              {note.before.mockup.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
              {note.before.mockup.subheadline}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-neutral-800 bg-neutral-950/80 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Kelemahan Nyata Versi 1:
            </div>
            <ul className="mt-2 space-y-1.5">
              {note.before.mockup.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs leading-relaxed text-neutral-200">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider Bar & Handle Line */}
        <div
          className="absolute top-0 bottom-0 z-20 w-1 bg-accent pointer-events-none shadow-md"
          style={{ left: `calc(${sliderPos}% - 2px)` }}>
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold shadow-md ring-2 ring-white">
            <span className="text-[10px] uppercase font-mono tracking-tighter">
              &lt;&gt;
            </span>
          </div>
        </div>

        {/* Range Input for Native Drag / Keyboard Control */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label={`Bandingkan versi sebelum dan sesudah untuk demo ${note.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={sliderPos}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Explanatory Caption below slider */}
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Geser garis tengah ke kiri atau ke kanan untuk membandingkan kedua versi.
      </p>

      {/* Rationale & Trade-off Cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-primary">
            Alasan Perubahan
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-foreground">
            {note.reason}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#A8530F]">
            Konsekuensi & Trade-off
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-foreground">
            {note.tradeoff}
          </p>
        </div>
      </div>
    </div>
  );
}
