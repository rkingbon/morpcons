/**
 * In-memory fixed-window rate limiter.
 *
 * Good for a single Node process. If you run several instances behind a load
 * balancer, replace this with a shared store (Redis, Upstash, etc.) — see
 * /docs/polar-setup#hosting-requirements.
 */
export function createRateLimiter({ limit, windowMs, maxKeys = 10000 }) {
  const hits = new Map();

  function sweep(now) {
    for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  }

  return {
    /** @returns {{ allowed: boolean, remaining: number, retryAfter: number }} */
    take(key, now = Date.now()) {
      let entry = hits.get(key);
      if (!entry || entry.reset <= now) {
        if (hits.size >= maxKeys) sweep(now);
        entry = { count: 0, reset: now + windowMs };
        hits.set(key, entry);
      }
      entry.count += 1;
      const allowed = entry.count <= limit;
      return {
        allowed,
        remaining: Math.max(0, limit - entry.count),
        retryAfter: allowed ? 0 : Math.ceil((entry.reset - now) / 1000),
      };
    },
    reset(key) {
      hits.delete(key);
    },
  };
}
