// http-backoff.js - gemeinsames Verhalten bei Rate-Limits (429) des HSP-Servers

// Ohne Retry-After-Header so lange warten
export const DEFAULT_RATE_LIMIT_WAIT_MS = 5 * 1000;
// Ab so vielen 429 in einem Lauf wird aufgegeben statt weiter zu versuchen
export const MAX_RATE_LIMIT_HITS = 2;

/**
 * Wartezeit aus dem Retry-After-Header (Sekunden oder HTTP-Datum) in ms, sonst der Standardwert.
 */
export function retryAfterMs(headers, fallbackMs = DEFAULT_RATE_LIMIT_WAIT_MS) {
  const value = headers?.get?.('retry-after');
  if (!value) return fallbackMs;
  const seconds = Number(value);
  if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
  const date = Date.parse(value);
  if (Number.isFinite(date)) return Math.max(0, date - Date.now());
  return fallbackMs;
}

/**
 * Exponentiell wachsender Abstand: base, 2*base, 4*base ... höchstens max.
 */
export function backoffDelay(step, baseMs, maxMs) {
  return Math.min(maxMs, baseMs * 2 ** Math.max(0, step));
}
