import assert from "node:assert/strict";
import { test } from "node:test";
import { ADDONS, formatIDR, PACKAGE_TIERS, tierBadgeClass, tierById } from "./pricing";
import type { PackageTier } from "./demo/types";

test("formatIDR memformat nilai mata uang rupiah standar", () => {
  const formatted = formatIDR(1500000);
  assert.match(formatted, /Rp\s?1\.500\.000/);
});

test("formatIDR kasus batas: nilai nol, negatif, desimal, dan nilai besar", () => {
  assert.match(formatIDR(0), /Rp\s?0/);
  assert.match(formatIDR(-500000), /-Rp\s?500\.000|Rp\s?-500\.000/);
  // Pembulatan tanpa desimal (maximumFractionDigits: 0)
  assert.match(formatIDR(1500000.75), /Rp\s?1\.500\.001/);
  assert.match(formatIDR(1000000000), /Rp\s?1\.000\.000\.000/);
});

test("tierById mengembalikan data paket valid berdasarkan id", () => {
  const starter = tierById("starter");
  assert.ok(starter);
  assert.equal(starter.name, "Starter");
  assert.equal(starter.firstPrice, 1500000);

  const bisnis = tierById("bisnis");
  assert.ok(bisnis);
  assert.equal(bisnis.popular, true);
});

test("tierById kasus batas: id kosong atau tidak dikenal mengembalikan undefined", () => {
  assert.equal(tierById("" as PackageTier), undefined);
  assert.equal(tierById("enterprise" as PackageTier), undefined);
});

test("tierBadgeClass mengembalikan class badge untuk tiap tier dan fallback", () => {
  assert.equal(tierBadgeClass("starter"), "bg-muted text-foreground border-border");
  assert.equal(tierBadgeClass("bisnis"), "bg-accent text-accent-foreground border-accent");
  assert.equal(tierBadgeClass("pro"), "bg-primary text-primary-foreground border-primary");
  assert.equal(tierBadgeClass("custom"), "bg-transparent text-primary border-primary");
  // Kasus batas: tier tidak dikenal jatuh ke default
  assert.equal(tierBadgeClass("unknown" as PackageTier), "bg-muted text-foreground border-border");
});

test("integritas data PACKAGE_TIERS dan ADDONS", () => {
  assert.equal(PACKAGE_TIERS.length, 4);
  PACKAGE_TIERS.forEach((tier) => {
    assert.ok(tier.firstPrice > 0);
    assert.ok(tier.renewalPrice > 0);
    assert.ok(tier.features.length > 0);
  });

  assert.equal(ADDONS.length, 5);
  ADDONS.forEach((addon) => {
    assert.ok(addon.price > 0);
    assert.ok(addon.unit.length > 0);
  });
});
