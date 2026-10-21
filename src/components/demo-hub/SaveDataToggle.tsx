"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import sizes from "@/lib/demo/sizes.json";

type SizeEntry = {
  htmlKb?: number;
  jsKb?: number;
  cssKb?: number;
  fontKb?: number;
  previewKb?: number;
  fullKb?: number;
  liteKb?: number;
};

type SizeReport = {
  generatedAt?: string | null;
  routes?: Record<string, SizeEntry>;
};

type SaveDataConnection = {
  saveData?: boolean;
  addEventListener?: (
    type: "change",
    listener: () => void,
  ) => void;
  removeEventListener?: (
    type: "change",
    listener: () => void,
  ) => void;
};

const report = sizes as SizeReport;

const getConnection = () => {
  if (typeof navigator === "undefined") return undefined;
  return (navigator as Navigator & { connection?: SaveDataConnection })
    .connection;
};

const subscribeSaveData = (onChange: () => void) => {
  if (typeof window === "undefined") return () => {};
  const reducedData = window.matchMedia("(prefers-reduced-data: reduce)");
  const connection = getConnection();
  reducedData.addEventListener("change", onChange);
  connection?.addEventListener?.("change", onChange);
  return () => {
    reducedData.removeEventListener("change", onChange);
    connection?.removeEventListener?.("change", onChange);
  };
};

const getAutoSaveData = () =>
  Boolean(getConnection()?.saveData) ||
  window.matchMedia("(prefers-reduced-data: reduce)").matches;

const HEMAT_CSS = `
html[data-hemat-kuota="true"] img[src*="/demo/preview/"] { display: none !important; }
html[data-hemat-kuota="true"] div:has(> img[src*="/demo/preview/"]) { display: none !important; }
`;

const formatKb = (value: number) =>
  `${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(
    Math.round(value),
  )} KB`;

export function SaveDataToggle() {
  const pathname = usePathname();
  const autoSaveData = useSyncExternalStore(
    subscribeSaveData,
    getAutoSaveData,
    () => false,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const enabled = choice ?? autoSaveData;

  useEffect(() => {
    const styleId = "hemat-kuota-style";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = HEMAT_CSS;
      document.head.appendChild(style);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.hematKuota = enabled ? "true" : "false";
    return () => {
      delete document.documentElement.dataset.hematKuota;
    };
  }, [enabled]);

  if (pathname !== "/demo") return null;

  const routeSize = report.routes?.["/demo"];
  const fullKb =
    typeof routeSize?.fullKb === "number" && routeSize.fullKb > 0
      ? routeSize.fullKb
      : null;
  const liteKb =
    typeof routeSize?.liteKb === "number" && routeSize.liteKb > 0
      ? routeSize.liteKb
      : null;
  const badgeKb = enabled ? (liteKb ?? fullKb) : fullKb;

  return (
    <div className="border-b border-neutral-200 bg-white">
      <div className="container mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            onClick={() => setChoice(!enabled)}
            className="group inline-flex items-center gap-2.5 rounded-md py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2">
            <span
              aria-hidden="true"
              className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${
                enabled
                  ? "border-neutral-900 bg-neutral-900"
                  : "border-neutral-300 bg-neutral-200 group-hover:bg-neutral-300"
              }`}>
              <span
                className={`absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                  enabled ? "translate-x-5.5" : "translate-x-1"
                }`}
              />
            </span>
            <span className="text-base font-medium text-neutral-900">
              Versi hemat kuota
            </span>
          </button>
          <span className="hidden text-sm text-neutral-600 md:inline">
            Gambar pratinjau dimatikan; kartu tetap bisa dibaca.
          </span>
        </div>

        {badgeKb !== null ? (
          <span
            title="Diukur dari hasil build .next"
            className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium tabular-nums text-neutral-700">
            Halaman ini {formatKb(badgeKb)}
            {enabled ? " tanpa gambar" : ""}
          </span>
        ) : null}
      </div>
    </div>
  );
}
