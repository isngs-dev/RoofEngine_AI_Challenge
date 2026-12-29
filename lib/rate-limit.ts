// ponytail: in-memory, so limits are per server instance and reset on deploy.
// Move to Redis or the host's firewall rules before running several instances under real traffic.
const hits = new Map<string, number[]>();

/** Records a hit and returns true while `key` is within `max` hits per window. */
export function allow(key: string, max: number, windowMs: number, now = Date.now()): boolean {
  if (hits.size > 5000) for (const [k, t] of hits) if (now - t[t.length - 1] > 3_600_000) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return false;
  hits.set(key, [...recent, now]);
  return true;
}

export const release = (key: string) => void hits.delete(key);
