import assert from "node:assert/strict";
import { test } from "node:test";
import { checkRateLimit, clientKeyFromHeaders } from "./rateLimit";

test("mengizinkan 5 panggilan lalu menolak panggilan ke-6", () => {
  const key = "test-basic";

  for (let i = 0; i < 5; i += 1) {
    const result = checkRateLimit(key);
    assert.equal(result.ok, true);
  }

  const blocked = checkRateLimit(key);
  assert.equal(blocked.ok, false);
  assert.ok(blocked.retryAfterSec > 0);
});

test("key berbeda tidak saling memengaruhi", () => {
  const allowedKey = "test-allowed";
  const otherKey = "test-other";

  for (let i = 0; i < 5; i += 1) {
    checkRateLimit(allowedKey);
  }

  assert.equal(checkRateLimit(allowedKey).ok, false);
  assert.equal(checkRateLimit(otherKey).ok, true);
});

test("clientKeyFromHeaders menangani header kosong", () => {
  assert.equal(clientKeyFromHeaders(new Headers()), "unknown");
});

test("clientKeyFromHeaders mengambil IP pertama dari x-forwarded-for", () => {
  const headers = new Headers({
    "x-forwarded-for": "203.0.113.7, 70.41.3.18",
  });

  assert.equal(clientKeyFromHeaders(headers), "203.0.113.7");
});

test("clientKeyFromHeaders memakai x-real-ip sebagai fallback", () => {
  const headers = new Headers({ "x-real-ip": "198.51.100.9" });

  assert.equal(clientKeyFromHeaders(headers), "198.51.100.9");
});
