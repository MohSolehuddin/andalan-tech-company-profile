import assert from "node:assert/strict";
import { test } from "node:test";
import { buildWaMessage, DEMO_WA, waLink } from "./wa";

test("waLink menghasilkan format tautan WhatsApp yang valid", () => {
  const link = waLink("Halo Andalan Tech");
  assert.equal(link, `https://wa.me/${DEMO_WA}?text=Halo%20Andalan%20Tech`);
});

test("waLink kasus batas: string kosong dan karakter khusus", () => {
  assert.equal(waLink(""), `https://wa.me/${DEMO_WA}?text=`);

  const complex = "Baris 1\nBaris 2 & Promo 50%? #1";
  const link = waLink(complex);
  assert.ok(link.includes(encodeURIComponent(complex)));
});

test("buildWaMessage menyusun teks ringkasan brief terisi", () => {
  const msg = buildWaMessage({
    usaha: "Restoran",
    tujuan: "Terima pesanan",
    budget: "3-5 juta",
    catatan: "Butuh cepat",
    source: "/paket",
  });

  assert.ok(msg.includes("Jenis usaha: Restoran"));
  assert.ok(msg.includes("Tujuan utama: Terima pesanan"));
  assert.ok(msg.includes("Kisaran budget: 3-5 juta"));
  assert.ok(msg.includes("Catatan tambahan: Butuh cepat"));
  assert.ok(msg.includes("Halaman asal: /paket"));
});

test("buildWaMessage kasus batas: argumen kosong dan spasi saja", () => {
  const emptyMsg = buildWaMessage();
  assert.ok(emptyMsg.includes("Jenis usaha: Belum dipilih"));
  assert.ok(emptyMsg.includes("Tujuan utama: Belum dipilih"));
  assert.ok(emptyMsg.includes("Kisaran budget: Belum dipilih"));
  assert.ok(!emptyMsg.includes("Catatan tambahan"));
  assert.ok(!emptyMsg.includes("Halaman asal"));

  const whitespaceMsg = buildWaMessage({
    usaha: "   ",
    tujuan: "   ",
    budget: "   ",
    catatan: "   ",
    source: "   ",
  });
  assert.ok(whitespaceMsg.includes("Jenis usaha: Belum dipilih"));
  assert.ok(!whitespaceMsg.includes("Catatan tambahan"));
  assert.ok(!whitespaceMsg.includes("Halaman asal"));
});
