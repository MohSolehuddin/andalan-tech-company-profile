const DEFAULT_LIMIT = 5;
const DEFAULT_WINDOW_MS = 10 * 60 * 1000;
const MAX_KEYS = 5000;

// Helper server-only: jangan diimpor dari komponen client.
// Penyimpanan in-memory bersifat per instance. Di Vercel serverless batas ini
// berlaku per instance, jadi cukup sebagai rem dasar (bukan proteksi global).
const hits = new Map<string, number[]>();

const pruneStaleKeys = (now: number, windowMs: number) => {
  if (hits.size <= MAX_KEYS) return;

  for (const [key, timestamps] of hits) {
    const active = timestamps.filter((timestamp) => now - timestamp < windowMs);
    if (active.length === 0) {
      hits.delete(key);
    } else {
      hits.set(key, active);
    }
  }
};

export function checkRateLimit(
  key: string,
  opts?: { limit?: number; windowMs?: number }
): { ok: boolean; retryAfterSec: number } {
  const limit = opts?.limit ?? DEFAULT_LIMIT;
  const windowMs = opts?.windowMs ?? DEFAULT_WINDOW_MS;
  const now = Date.now();
  const windowStart = now - windowMs;
  const normalizedKey = key.trim() || "unknown";
  const recent = (hits.get(normalizedKey) ?? []).filter(
    (timestamp) => timestamp > windowStart
  );

  if (recent.length >= limit) {
    hits.set(normalizedKey, recent);
    const retryAfterMs = (recent[0] ?? now) + windowMs - now;
    return {
      ok: false,
      retryAfterSec: Math.max(1, Math.ceil(retryAfterMs / 1000)),
    };
  }

  recent.push(now);
  hits.set(normalizedKey, recent);
  pruneStaleKeys(now, windowMs);

  return { ok: true, retryAfterSec: 0 };
}

export function clientKeyFromHeaders(h: Headers): string {
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = h.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}
