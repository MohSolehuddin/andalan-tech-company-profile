import assert from "node:assert/strict";
import { test } from "node:test";
import { getDemoFit } from "./fits";
import type { DemoItem } from "./types";

test("getDemoFit mengembalikan daftar kecocokan untuk demo terdaftar", () => {
  const item: DemoItem = {
    slug: "warung",
    name: "Warung Makan",
    category: "Kuliner & F&B",
    package: "starter",
    niche: "Kuliner",
    tagline: "",
    description: "",
    emoji: "🍲",
    accentBg: "",
    accentText: "",
    ring: "",
    highlights: ["Menu harian"],
  };

  const fit = getDemoFit(item);
  assert.ok(fit.good.length <= 2);
  assert.ok(fit.notFor.length <= 2);
  assert.ok(fit.good[0].includes("Warung makan"));
});

test("getDemoFit kasus batas: fallback ke highlights untuk slug yang tidak terdaftar", () => {
  const customItem: DemoItem = {
    slug: "usaha-unik-xyz",
    name: "Usaha Kustom",
    category: "Jasa & Profesional",
    package: "starter",
    niche: "Jasa",
    tagline: "",
    description: "",
    emoji: "⭐",
    accentBg: "",
    accentText: "",
    ring: "",
    highlights: ["Fitur A Khusus", "Fitur B Khusus", "Fitur C Khusus"],
  };

  const fit = getDemoFit(customItem);
  assert.equal(fit.good.length, 2);
  assert.equal(fit.good[0], "Fitur A Khusus");
  assert.equal(fit.good[1], "Fitur B Khusus");
  assert.equal(fit.notFor.length, 2);
});

test("getDemoFit kasus batas: fallback umum saat highlights kosong untuk slug tidak terdaftar", () => {
  const emptyItem: DemoItem = {
    slug: "usaha-tanpa-highlight",
    name: "Usaha Kosong",
    category: "Jasa & Profesional",
    package: "starter",
    niche: "Jasa",
    tagline: "",
    description: "",
    emoji: "⭐",
    accentBg: "",
    accentText: "",
    ring: "",
    highlights: [],
  };

  const fit = getDemoFit(emptyItem);
  assert.equal(fit.good.length, 2);
  assert.equal(fit.good[0], "Usaha yang ingin tampil profesional");
  assert.equal(fit.good[1], "Pesanan & konsultasi via WhatsApp");
  assert.equal(fit.notFor.length, 2);
});
