import assert from "node:assert/strict";
import { test } from "node:test";
import { OBJECTIONS } from "./objections";

test("OBJECTIONS memuat daftar tanya jawab dengan kolom wajib yang terisi", () => {
  assert.ok(OBJECTIONS.length >= 8);
  OBJECTIONS.forEach((item) => {
    assert.ok(item.id.trim().length > 0);
    assert.ok(item.category.trim().length > 0);
    assert.ok(item.question.trim().length > 0);
    assert.ok(item.coreObjection.trim().length > 0);
    assert.ok(item.answer.trim().length > 0);
  });
});

test("setiap id objection bersifat unik dan berbentuk format slug", () => {
  const ids = OBJECTIONS.map((item) => item.id);
  const uniqueIds = new Set(ids);
  assert.equal(uniqueIds.size, ids.length);

  ids.forEach((id) => {
    assert.match(id, /^[a-z0-9-]+$/);
  });
});

test("kasus batas: verifikasi kebijakan penolakan jujur (isHonestRefusal)", () => {
  const refusals = OBJECTIONS.filter((item) => item.isHonestRefusal === true);
  assert.equal(refusals.length, 1);
  assert.equal(refusals[0].id, "kapan-menolak-menjual");
  assert.equal(refusals[0].category, "Kebijakan & Batasan");

  const nonRefusals = OBJECTIONS.filter((item) => !item.isHonestRefusal);
  assert.ok(nonRefusals.length >= 7);
});

test("pertanyaan diakhiri tanda tanya dan actionTip terisi bila didefinisikan", () => {
  OBJECTIONS.forEach((item) => {
    assert.ok(item.question.endsWith("?"));
    if (item.actionTip !== undefined) {
      assert.ok(item.actionTip.trim().length > 0);
    }
  });
});
