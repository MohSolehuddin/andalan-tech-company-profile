"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWaMessage, waLink } from "@/lib/demo/wa";

const USAHA_OPTIONS = [
  "Kuliner / warung",
  "Toko / retail",
  "Jasa / profesional",
  "Klinik / kesehatan",
  "Pendidikan",
  "Lainnya",
] as const;

const TUJUAN_OPTIONS = [
  "Jualan online",
  "Terima booking",
  "Muncul di Google",
  "Belum tahu, bantu pilihkan",
] as const;

const BUDGET_OPTIONS = [
  "Di bawah Rp 2 juta",
  "Rp 2–5 juta",
  "Rp 5–10 juta",
  "Di atas Rp 10 juta",
  "Belum tahu",
] as const;

const STORAGE_KEY = "andalan:brief:v1";

interface BriefDraft {
  usaha: string;
  tujuan: string;
  budget: string;
  catatan: string;
}

const EMPTY_DRAFT: BriefDraft = {
  usaha: "",
  tujuan: "",
  budget: "",
  catatan: "",
};

const pickOption = (value: unknown, options: readonly string[]) =>
  typeof value === "string" && options.includes(value) ? value : "";

interface ChipGroupProps {
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

const ChipGroup = ({ legend, options, value, onChange }: ChipGroupProps) => (
  <fieldset>
    <legend className="text-sm font-semibold text-foreground">{legend}</legend>
    <div className="mt-3 flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = value === option;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(selected ? "" : option)}
            className={`inline-flex min-h-11 items-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] focus-visible:ring-offset-2 ${
              selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-white text-foreground hover:border-primary/50 hover:bg-muted/50"
            }`}>
            {option}
          </button>
        );
      })}
    </div>
  </fieldset>
);

export default function BriefChips() {
  const [draft, setDraft] = useState<BriefDraft>(EMPTY_DRAFT);
  const [storageError, setStorageError] = useState(false);
  const [sourceUrl, setSourceUrl] = useState("/?src=brief");
  const hydratedRef = useRef(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          try {
            const parsed: unknown = JSON.parse(raw);
            if (parsed && typeof parsed === "object") {
              const value = parsed as Partial<BriefDraft>;
              setDraft({
                usaha: pickOption(value.usaha, USAHA_OPTIONS),
                tujuan: pickOption(value.tujuan, TUJUAN_OPTIONS),
                budget: pickOption(value.budget, BUDGET_OPTIONS),
                catatan:
                  typeof value.catatan === "string"
                    ? value.catatan.slice(0, 200)
                    : "",
              });
            }
          } catch {
            window.localStorage.removeItem(STORAGE_KEY);
          }
        }
      } catch {
        setStorageError(true);
      }

      hydratedRef.current = true;

      const url = new URL(window.location.href);
      url.searchParams.set("src", "brief");
      setSourceUrl(url.toString());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      if (storageError) queueMicrotask(() => setStorageError(false));
    } catch {
      queueMicrotask(() => setStorageError(true));
    }
  }, [draft, storageError]);

  const setField = (field: keyof BriefDraft, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const complete = Boolean(draft.usaha && draft.tujuan && draft.budget);
  const message = buildWaMessage({
    usaha: draft.usaha,
    tujuan: draft.tujuan,
    budget: draft.budget,
    catatan: draft.catatan,
    source: sourceUrl,
  });

  const saveDraft = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      setStorageError(true);
    }
  };

  return (
    <section id="brief" className="border-y border-border bg-muted/30 px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A8530F]">
            Brief tiga ketukan
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Ceritakan kebutuhan tanpa menulis panjang
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            Pilih tiga hal, tambah satu catatan bila perlu. Pesan WhatsApp-nya
            sudah rapi sebelum Anda kirim.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6 rounded-xl border border-border bg-card p-6">
            <ChipGroup
              legend="Jenis usaha"
              options={USAHA_OPTIONS}
              value={draft.usaha}
              onChange={(value) => setField("usaha", value)}
            />
            <ChipGroup
              legend="Tujuan utama"
              options={TUJUAN_OPTIONS}
              value={draft.tujuan}
              onChange={(value) => setField("tujuan", value)}
            />
            <ChipGroup
              legend="Kisaran budget"
              options={BUDGET_OPTIONS}
              value={draft.budget}
              onChange={(value) => setField("budget", value)}
            />

            <div>
              <label
                htmlFor="brief-catatan"
                className="text-sm font-semibold text-foreground">
                Satu hal yang paling ingin diselesaikan (opsional)
              </label>
              <textarea
                id="brief-catatan"
                value={draft.catatan}
                onChange={(event) => setField("catatan", event.target.value)}
                maxLength={200}
                rows={3}
                placeholder="Contoh: pesanan sering hilang di chat Instagram."
                className="mt-2 w-full resize-none rounded-lg border border-input bg-white px-3 py-2 text-base leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220]"
              />
              <p className="mt-1 text-right text-xs text-muted-foreground">
                {draft.catatan.length}/200
              </p>
            </div>

            <p
              className={`text-sm ${
                storageError ? "text-destructive" : "text-muted-foreground"
              }`}>
              {storageError
                ? "Draft tidak bisa disimpan di browser ini. Pilihan tetap bisa dikirim lewat WhatsApp."
                : "Draft tersimpan otomatis di perangkat ini."}
            </p>
          </div>

          <aside className="h-fit rounded-xl bg-primary p-6 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              Ringkasan brief
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-white/70">Jenis usaha</dt>
                <dd className="mt-0.5 font-medium">
                  {draft.usaha || "Belum dipilih"}
                </dd>
              </div>
              <div>
                <dt className="text-white/70">Tujuan utama</dt>
                <dd className="mt-0.5 font-medium">
                  {draft.tujuan || "Belum dipilih"}
                </dd>
              </div>
              <div>
                <dt className="text-white/70">Kisaran budget</dt>
                <dd className="mt-0.5 font-medium">
                  {draft.budget || "Belum dipilih"}
                </dd>
              </div>
            </dl>

            {complete ? (
              <a
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={saveDraft}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
                <MessageCircle className="h-4 w-4" />
                Kirim brief lewat WhatsApp
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="mt-5 inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-semibold text-white/70">
                Lengkapi tiga pilihan
              </button>
            )}

            <p className="mt-3 text-xs leading-relaxed text-white/80">
              Dibalas maksimal 1 hari kerja, isi: estimasi + 2 pertanyaan
              lanjutan. Tidak ada follow-up berulang.
            </p>

            <details className="mt-5 rounded-lg border border-white/20 bg-white/10 p-3">
              <summary className="cursor-pointer text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Lihat pesan yang akan dikirim
              </summary>
              <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-white/85">
                {message}
              </p>
            </details>
          </aside>
        </div>
      </div>
    </section>
  );
}
