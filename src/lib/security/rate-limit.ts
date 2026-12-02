import { createHash } from 'node:crypto';

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAtMs: number;
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check(key: string): RateLimitResult;
}

export interface MemoryRateLimiterOptions {
  maxRequests: number;
  windowMs: number;
  maxTrackedKeys?: number;
}

/**
 * Sliding-window in-memory rate limiter with automatic pruning and bounded key storage.
 * Implements `RateLimiter` so it can be swapped for Redis/Upstash in multi-instance deployments.
 */
export function createMemoryRateLimiter(
  options: MemoryRateLimiterOptions
): RateLimiter {
  const { maxRequests, windowMs, maxTrackedKeys = 2000 } = options;
  const buckets = new Map<string, number[]>();

  const pruneExpired = (now: number) => {
    const windowStart = now - windowMs;
    for (const [key, timestamps] of buckets.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        buckets.delete(key);
      } else {
        buckets.set(key, active);
      }
    }
  };

  return {
    check(key: string): RateLimitResult {
      const now = Date.now();
      const windowStart = now - windowMs;

      if (buckets.size >= maxTrackedKeys) {
        pruneExpired(now);
        if (buckets.size >= maxTrackedKeys) {
          const oldestKey = buckets.keys().next().value;
          if (oldestKey !== undefined) {
            buckets.delete(oldestKey);
          }
        }
      }

      const existing = buckets.get(key) ?? [];
      const activeTimestamps = existing.filter((ts) => ts > windowStart);

      if (activeTimestamps.length >= maxRequests) {
        const oldestInWindow = activeTimestamps[0] ?? now;
        const resetAtMs = oldestInWindow + windowMs;
        const retryAfterSeconds = Math.max(
          1,
          Math.ceil((resetAtMs - now) / 1000)
        );

        buckets.set(key, activeTimestamps);
        return {
          allowed: false,
          limit: maxRequests,
          remaining: 0,
          resetAtMs,
          retryAfterSeconds,
        };
      }

      activeTimestamps.push(now);
      buckets.set(key, activeTimestamps);

      const oldestInWindow = activeTimestamps[0] ?? now;
      return {
        allowed: true,
        limit: maxRequests,
        remaining: Math.max(0, maxRequests - activeTimestamps.length),
        resetAtMs: oldestInWindow + windowMs,
        retryAfterSeconds: 0,
      };
    },
  };
}

/**
 * Produces an irreversible SHA-256 key from request network headers so raw IP addresses
 * are never stored in memory buckets or emitted to logs.
 */
export function getHashedClientKey(request: Request): string {
  const netlifyIp = request.headers.get('x-nf-client-connection-ip')?.trim();
  const forwardedFor = request.headers.get('x-forwarded-for');
  const firstHopIp = forwardedFor?.split(',')[0]?.trim();
  const rawIdentifier =
    netlifyIp ||
    firstHopIp ||
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('user-agent')?.slice(0, 80) ||
    'unknown-client';

  return createHash('sha256').update(rawIdentifier).digest('hex').slice(0, 32);
}

export function buildRateLimitHeaders(
  result: RateLimitResult
): Record<string, string> {
  const headers: Record<string, string> = {
    'X-RateLimit-Limit': String(result.limit),
    'X-RateLimit-Remaining': String(result.remaining),
    'X-RateLimit-Reset': String(Math.ceil(result.resetAtMs / 1000)),
  };

  if (!result.allowed) {
    headers['Retry-After'] = String(result.retryAfterSeconds);
  }

  return headers;
}
