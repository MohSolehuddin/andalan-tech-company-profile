/**
 * Shared WhatsApp helper for the demo sites.
 * All demo CTAs route to Andalan Tech's WhatsApp so leads are visible.
 * v1.0.0
 */
export const DEMO_WA = "6287745968545";

export function waLink(message: string): string {
  return `https://wa.me/${DEMO_WA}?text=${encodeURIComponent(message)}`;
}

export interface WaBrief {
  usaha?: string;
  tujuan?: string;
  budget?: string;
  catatan?: string;
  source?: string;
}

const briefValue = (value?: string) => value?.trim() || "Belum dipilih";

export function buildWaMessage(brief: WaBrief = {}): string {
  const lines = [
    "Halo Andalan Tech, saya mau minta estimasi website.",
    "",
    `Jenis usaha: ${briefValue(brief.usaha)}`,
    `Tujuan utama: ${briefValue(brief.tujuan)}`,
    `Kisaran budget: ${briefValue(brief.budget)}`,
  ];

  const catatan = brief.catatan?.trim();
  if (catatan) lines.push(`Catatan tambahan: ${catatan}`);

  const source = brief.source?.trim();
  if (source) lines.push("", `Halaman asal: ${source}`);

  return lines.join("\n");
}
