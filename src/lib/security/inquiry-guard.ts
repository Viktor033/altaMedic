import {
  buildRateLimitHeaders,
  createMemoryRateLimiter,
  getHashedClientKey,
  type RateLimiter,
} from './rate-limit';

export const MAX_INQUIRY_PAYLOAD_BYTES = 16_384; // 16 KB

export const NO_STORE_HEADERS: Readonly<Record<string, string>> = {
  'Cache-Control': 'no-store, max-age=0',
  Pragma: 'no-cache',
};

const defaultInquiryLimiter: RateLimiter = createMemoryRateLimiter({
  maxRequests: 5,
  windowMs: 10 * 60 * 1000, // 5 requests per 10 minutes per hashed client key
});

export type InquiryGuardOutcome =
  | {
      ok: true;
      body: Record<string, unknown>;
      headers: Record<string, string>;
    }
  | {
      ok: false;
      status: number;
      message: string;
      headers: Record<string, string>;
    };

function isSameOriginAllowed(request: Request): boolean {
  const originHeader = request.headers.get('origin');
  if (!originHeader) {
    return true;
  }

  let originHost: string;
  try {
    originHost = new URL(originHeader).host.toLowerCase();
  } catch {
    return false;
  }

  const allowedHosts = new Set<string>();
  const rawHostHeader =
    request.headers.get('x-forwarded-host') ?? request.headers.get('host');

  if (rawHostHeader) {
    const firstHost = rawHostHeader.split(',')[0]?.trim().toLowerCase();
    if (firstHost) {
      allowedHosts.add(firstHost);
    }
  }

  const envUrls = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.URL,
    process.env.DEPLOY_PRIME_URL,
  ];
  for (const candidateUrl of envUrls) {
    if (!candidateUrl) {
      continue;
    }
    try {
      allowedHosts.add(new URL(candidateUrl).host.toLowerCase());
    } catch {
      // Ignore malformed env URL values
    }
  }

  if (allowedHosts.size === 0) {
    return true;
  }

  return allowedHosts.has(originHost);
}

/**
 * Reusable server-side guard hook for inquiry endpoints:
 * enforces same-origin check, JSON content type, rate limiting, byte-size cap, and safe JSON parsing.
 */
export async function guardInquiryRequest(
  request: Request,
  limiter: RateLimiter = defaultInquiryLimiter
): Promise<InquiryGuardOutcome> {
  const baseHeaders: Record<string, string> = { ...NO_STORE_HEADERS };

  if (!isSameOriginAllowed(request)) {
    return {
      ok: false,
      status: 403,
      message: 'Origen de solicitud no autorizado.',
      headers: baseHeaders,
    };
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return {
      ok: false,
      status: 415,
      message: 'El contenido debe enviarse en formato JSON.',
      headers: baseHeaders,
    };
  }

  const clientKey = getHashedClientKey(request);
  const rateResult = limiter.check(clientKey);
  const mergedHeaders: Record<string, string> = {
    ...baseHeaders,
    ...buildRateLimitHeaders(rateResult),
  };

  if (!rateResult.allowed) {
    return {
      ok: false,
      status: 429,
      message:
        'Demasiadas solicitudes en un período breve. Esperá unos minutos antes de reintentar.',
      headers: mergedHeaders,
    };
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return {
      ok: false,
      status: 400,
      message: 'No pudimos leer el cuerpo de la solicitud.',
      headers: mergedHeaders,
    };
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_INQUIRY_PAYLOAD_BYTES) {
    return {
      ok: false,
      status: 413,
      message: 'La consulta supera el tamaño máximo permitido.',
      headers: mergedHeaders,
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      status: 400,
      message: 'No pudimos interpretar los datos enviados. Intentá nuevamente.',
      headers: mergedHeaders,
    };
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return {
      ok: false,
      status: 400,
      message: 'El formato de la solicitud no es válido.',
      headers: mergedHeaders,
    };
  }

  return {
    ok: true,
    body: parsed as Record<string, unknown>,
    headers: mergedHeaders,
  };
}
