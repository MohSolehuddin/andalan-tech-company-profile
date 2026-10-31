import assert from "node:assert/strict";
import { test } from "node:test";
import { PROCESS_TIMELINE } from "./process";

test("PROCESS_TIMELINE memuat 7 tahapan kerja yang berurutan dari 1 sampai 7", () => {
  assert.equal(PROCESS_TIMELINE.length, 7);
  PROCESS_TIMELINE.forEach((step, index) => {
    assert.equal(step.step, index + 1);
  });
});

test("PROCESS_TIMELINE memiliki slug unik dan format yang valid", () => {
  const slugs = PROCESS_TIMELINE.map((step) => step.slug);
  const uniqueSlugs = new Set(slugs);
  assert.equal(uniqueSlugs.size, slugs.length);

  slugs.forEach((slug) => {
    assert.match(slug, /^[a-z0-9-]+$/);
  });
});

test("kasus batas: tahap awal adalah brief dan tahap akhir adalah peluncuran di hari 13-14", () => {
  const first = PROCESS_TIMELINE[0];
  assert.equal(first.slug, "brief");
  assert.equal(first.dayRange, "Hari 1–2");

  const last = PROCESS_TIMELINE[PROCESS_TIMELINE.length - 1];
  assert.equal(last.slug, "launch");
  assert.equal(last.dayRange, "Hari 13–14");
});

test("setiap tahap memiliki rincian tugas teknis dan tugas klien yang tidak kosong", () => {
  PROCESS_TIMELINE.forEach((step) => {
    assert.ok(step.name.trim().length > 0);
    assert.ok(step.targetOutput.trim().length > 0);

    assert.ok(step.ourTasks.length > 0);
    step.ourTasks.forEach((task) => {
      assert.ok(task.trim().length > 0);
    });

    assert.ok(step.clientTasks.length > 0);
    step.clientTasks.forEach((task) => {
      assert.ok(task.trim().length > 0);
    });
  });
});
