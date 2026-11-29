import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildDemoMetadata,
  buildPageMetadata,
  canonicalUrl,
  DEFAULT_OG_IMAGE,
  DEFAULT_SITE_URL,
  getSiteUrl,
  normalizePath,
  stripBrandSuffix,
} from "./seo";

test("getSiteUrl menormalisasi URL valid dan fallback saat kosong atau rusak", () => {
  assert.equal(
    getSiteUrl("https://andalan-tech.msytc.my.id/"),
    "https://andalan-tech.msytc.my.id"
  );
  assert.equal(getSiteUrl("https://andalan.tech/sub/path"), "https://andalan.tech");
  assert.equal(getSiteUrl(""), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl("   "), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl("javascript:alert(1)"), DEFAULT_SITE_URL);
  assert.equal(getSiteUrl("not-a-url"), DEFAULT_SITE_URL);
});

test("normalizePath dan canonicalUrl menghasilkan URL bersih", () => {
  assert.equal(normalizePath(""), "/");
  assert.equal(normalizePath("/"), "/");
  assert.equal(normalizePath("/paket/"), "/paket");
  assert.equal(normalizePath("demo/warung///"), "/demo/warung");
  assert.equal(
    canonicalUrl("/", "https://andalan-tech.msytc.my.id"),
    "https://andalan-tech.msytc.my.id/"
  );
  assert.equal(
    canonicalUrl("/paket", "https://andalan-tech.msytc.my.id/"),
    "https://andalan-tech.msytc.my.id/paket"
  );
});

test("stripBrandSuffix menghapus akhiran brand agar tidak ganda", () => {
  assert.equal(
    stripBrandSuffix("Paket & Harga — Andalan Tech"),
    "Paket & Harga"
  );
  assert.equal(stripBrandSuffix("Demo Warung | Andalan Tech"), "Demo Warung");
  assert.equal(stripBrandSuffix("Alur Kerja - Andalan Tech"), "Alur Kerja");
  assert.equal(stripBrandSuffix("Tanpa Suffix"), "Tanpa Suffix");
});

test("buildPageMetadata menyusun canonical, OG, Twitter, dan robots dengan benar", () => {
  const meta = buildPageMetadata({
    title: "Paket & Harga — Andalan Tech",
    description: "Pilihan paket website transparan.",
    path: "/paket",
  });

  assert.equal(meta.title, "Paket & Harga");
  assert.equal(meta.alternates?.canonical, "/paket");
  assert.equal(meta.openGraph?.title, "Paket & Harga | Andalan Tech");
  assert.equal(meta.openGraph?.url, "/paket");
  assert.ok(meta.twitter && "card" in meta.twitter && meta.twitter.card === "summary_large_image");
  assert.ok(typeof meta.robots === "object" && meta.robots !== null);
  if (typeof meta.robots === "object" && meta.robots !== null) {
    assert.equal(meta.robots.index, true);
    assert.equal(meta.robots.follow, true);
  }
});

test("buildDemoMetadata set noindex+follow dan pakai gambar preview demo", () => {
  const meta = buildDemoMetadata({
    slug: "warung",
    title: "Warung Sederhana Jaya — Demo Warung | Andalan Tech",
    description: "Demo website warung.",
  });

  assert.equal(meta.title, "Warung Sederhana Jaya — Demo Warung");
  assert.equal(meta.alternates?.canonical, "/demo/warung");
  assert.ok(typeof meta.robots === "object" && meta.robots !== null);
  if (typeof meta.robots === "object" && meta.robots !== null) {
    assert.equal(meta.robots.index, false);
    assert.equal(meta.robots.follow, true);
  }
  const images = meta.openGraph?.images;
  assert.ok(Array.isArray(images) && images.length > 0);
  if (Array.isArray(images)) {
    const first = images[0] as { url?: string };
    assert.equal(first.url, "/demo/preview/warung.webp");
  }

  const fallbackMeta = buildDemoMetadata({
    slug: "dashboard",
    title: "NusaAdmin",
    description: "Demo dashboard.",
    hasPreviewImage: false,
  });
  const fbImages = fallbackMeta.openGraph?.images;
  if (Array.isArray(fbImages)) {
    const first = fbImages[0] as { url?: string };
    assert.equal(first.url, DEFAULT_OG_IMAGE);
  }
});
