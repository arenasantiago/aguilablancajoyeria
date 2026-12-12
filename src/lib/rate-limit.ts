import { NextRequest, NextResponse } from "next/server";

interface RateBucket {
  count: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, RateBucket>();

export interface RateLimitOptions {
  namespace: string;
  limit: number;
  windowMs: number;
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "127.0.0.1";
}

/**
 * Rate limiter en memoria (sliding/fixed window) para MVP local.
 * En producción multi-instancia reemplazar el almacenamiento por Upstash Redis.
 */
export function checkRateLimit(
  req: NextRequest,
  options: RateLimitOptions
): { allowed: true } | { allowed: false; response: NextResponse } {
  const ip = getClientIp(req);
  const key = `${options.namespace}:${ip}`;
  const now = Date.now();
  const existing = memoryBuckets.get(key);

  if (!existing || existing.resetAt <= now) {
    memoryBuckets.set(key, { count: 1, resetAt: now + options.windowMs });
    return { allowed: true };
  }

  if (existing.count >= options.limit) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return {
      allowed: false,
      response: NextResponse.json(
        {
          error: {
            code: "RATE_LIMITED",
            message:
              "Has realizado demasiadas solicitudes. Intenta nuevamente en unos momentos.",
          },
        },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfterSec) },
        }
      ),
    };
  }

  existing.count += 1;
  return { allowed: true };
}
