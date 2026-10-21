"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Share2 } from "lucide-react";

type ShareNavigator = Navigator & {
  share?: (data: ShareData) => Promise<void>;
};

const subscribePointer = (onChange: () => void) => {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(pointer: coarse)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const getCanShare = () =>
  typeof navigator !== "undefined" &&
  typeof navigator.share === "function" &&
  window.matchMedia("(pointer: coarse)").matches;

export function QrShare() {
  const pathname = usePathname();
  const slug = pathname?.startsWith("/demo/")
    ? pathname.split("/")[2]
    : undefined;
  const [qrMissing, setQrMissing] = useState(false);
  const [shareStatus, setShareStatus] = useState<"idle" | "error">("idle");
  const canShare = useSyncExternalStore(
    subscribePointer,
    getCanShare,
    () => false,
  );

  if (!slug) return null;

  const handleShare = async () => {
    const shareNavigator = navigator as ShareNavigator;
    if (typeof shareNavigator.share !== "function") return;

    try {
      await shareNavigator.share({
        title: "Demo website Andalan Tech",
        text: "Coba demo ini langsung di HP Anda.",
        url: window.location.href,
      });
      setShareStatus("idle");
    } catch (error) {
      if ((error as DOMException)?.name !== "AbortError") {
        setShareStatus("error");
      }
    }
  };

  if (canShare) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950">
          <Share2 className="h-3.5 w-3.5" />
          Buka di HP
        </button>
        <span aria-live="polite" className="sr-only">
          {shareStatus === "error"
            ? "Menu bagikan gagal dibuka. Salin tautan dari bilah alamat."
            : ""}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {!qrMissing ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/demo/qr/${slug}.svg`}
            alt={`Kode QR menuju demo ${slug}`}
            width={40}
            height={40}
            onError={() => setQrMissing(true)}
            className="h-10 w-10 shrink-0 rounded-sm border border-white/20 bg-white p-0.5"
          />
          <div className="hidden leading-tight sm:block">
            <span className="block text-xs font-semibold text-white">
              Buka di HP
            </span>
            <span className="hidden text-xs text-neutral-300 md:block">
              Dibuka di layar 390px — persis seperti pelanggan Anda melihatnya
            </span>
          </div>
        </>
      ) : (
        <a
          href={`/demo/${slug}`}
          className="text-xs font-semibold text-white underline underline-offset-4 hover:text-neutral-200">
          Buka demo di tab ini
        </a>
      )}
    </div>
  );
}
