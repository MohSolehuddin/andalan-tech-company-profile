import assert from "node:assert/strict";
import { test } from "node:test";
import {
  liveBookingUrl,
  liveDemoBase,
  liveDemoUrl,
  liveKulinerTemaUrl,
  liveKulinerUrl,
  liveProyekUrl,
  liveSkorWebUrl,
} from "./live";

test("live demo URL helpers mengembalikan null saat NEXT_PUBLIC_DEMO_BASE kosong", () => {
  const prev = process.env.NEXT_PUBLIC_DEMO_BASE;
  delete process.env.NEXT_PUBLIC_DEMO_BASE;
  try {
    assert.equal(liveDemoBase(), "");
    assert.equal(liveProyekUrl(), null);
    assert.equal(liveSkorWebUrl(), null);
    assert.equal(liveKulinerUrl(), null);
    assert.equal(liveKulinerTemaUrl(), null);
    assert.equal(liveBookingUrl(), null);
    assert.equal(liveDemoUrl("klinik-gigi"), null);
  } finally {
    if (prev !== undefined) process.env.NEXT_PUBLIC_DEMO_BASE = prev;
  }
});

test("live demo URL helpers membentuk URL bersih tanpa trailing slash ganda", () => {
  const prev = process.env.NEXT_PUBLIC_DEMO_BASE;
  process.env.NEXT_PUBLIC_DEMO_BASE = "https://andalan.msytc.my.id///";
  try {
    assert.equal(liveDemoBase(), "https://andalan.msytc.my.id");
    assert.equal(liveProyekUrl(), "https://andalan.msytc.my.id/demo/proyek");
    assert.equal(liveSkorWebUrl(), "https://andalan.msytc.my.id/skor-web");
    assert.equal(liveKulinerUrl(), "https://andalan.msytc.my.id/demo/kuliner");
    assert.equal(liveKulinerTemaUrl(), "https://andalan.msytc.my.id/demo/kuliner/tema");
    assert.equal(liveBookingUrl(), "https://andalan.msytc.my.id/demo");
    assert.equal(liveDemoUrl("apotek"), "https://andalan.msytc.my.id/demo/proyek/apotek");
  } finally {
    if (prev !== undefined) {
      process.env.NEXT_PUBLIC_DEMO_BASE = prev;
    } else {
      delete process.env.NEXT_PUBLIC_DEMO_BASE;
    }
  }
});
