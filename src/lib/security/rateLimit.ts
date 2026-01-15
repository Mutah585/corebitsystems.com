import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/* --------------------------------------------------------
 * Redis (optional, graceful fallback)
 * ------------------------------------------------------ */

const hasRedis =
  Boolean(process.env.UPSTASH_REDIS_REST_URL) &&
  Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);

const redis = hasRedis
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  : null;

/* --------------------------------------------------------
 * Rate limit scopes
 * ------------------------------------------------------ */

export type RateLimitScope =
  | "contact"
  | "privacy"
  | "og"
  | "public";

/* --------------------------------------------------------
 * Limits config (single source of truth)
 * ------------------------------------------------------ */

const LIMITS: Record<
  RateLimitScope,
  {
    max: number;
    window: `${number} ${"s" | "m" | "h"}`;
    analytics: boolean;
  }
> = {
  contact: {
    max: 5,
    window: "1 m",
    analytics: true,
  },

  privacy: {
    max: 8,
    window: "1 m",
    analytics: true,
  },

  og: {
    max: 30,
    window: "1 m",
    analytics: false, // не шумим графиками
  },

  public: {
    max: 30,
    window: "1 m",
    analytics: false,
  },
};

/* --------------------------------------------------------
 * Rate limiters (created only if Redis exists)
 * ------------------------------------------------------ */

export const rateLimiters: Record<
  RateLimitScope,
  Ratelimit
> | null = redis
  ? (Object.fromEntries(
      (Object.keys(LIMITS) as RateLimitScope[]).map((scope) => {
        const cfg = LIMITS[scope];

        return [
          scope,
          new Ratelimit({
            redis,
            limiter: Ratelimit.slidingWindow(cfg.max, cfg.window),
            analytics: cfg.analytics,
            prefix: `corebit:ratelimit:${scope}`,
          }),
        ];
      })
    ) as Record<RateLimitScope, Ratelimit>)
  : null;

/* --------------------------------------------------------
 * Public result type (no private imports)
 * ------------------------------------------------------ */

export interface RateLimitResult {
  success: boolean;
  limit?: number;
  remaining?: number;
  reset?: number;
}

/* --------------------------------------------------------
 * Helper (safe, silent fallback)
 * ------------------------------------------------------ */

export async function checkRateLimit(
  scope: RateLimitScope,
  identifier: string
): Promise<RateLimitResult> {
  // No Redis → no blocking (dev / offline / edge-safe)
  if (!rateLimiters) {
    return { success: true };
  }

  const limiter = rateLimiters[scope];
  if (!limiter) {
    return { success: true };
  }

  const id = identifier.trim().toLowerCase();

  try {
    return await limiter.limit(id);
  } catch (err) {
    // Никогда не ломаем прод из-за rate limit infra
    console.error(`⚠️ RateLimit error [${scope}]`, err);
    return { success: true };
  }
}
