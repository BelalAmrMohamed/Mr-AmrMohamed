// Per-visitor limits. Uses the database so the count is shared by all server instances;
// falls back to this instance's memory if the database (or migration) is not available.
import { createHash } from 'node:crypto';
import { db, isSupabaseConfigured } from './supabase.js';
import { getClientIp } from './request-meta.js';

const memory = new Map();

function hitMemory(key, seconds) {
  const now = Date.now();
  let e = memory.get(key);
  if (!e || now >= e.until) {
    if (memory.size > 5000) memory.clear();
    memory.set(key, (e = { n: 0, until: now + seconds * 1000 }));
  }
  return ++e.n;
}

/** True when this visitor is over any of the [max, seconds] rules. */
export async function isRateLimited(req, scope, rules) {
  const ip = createHash('sha256').update(String(getClientIp(req) || 'unknown')).digest('hex').slice(0, 24);
  for (const [max, seconds] of rules) {
    const key = `${scope}:${seconds}:${ip}`;
    let n = hitMemory(key, seconds);
    if (isSupabaseConfigured()) {
      try {
        n = Number(await db.rpc('hit_rate_limit', { p_key: key, p_window_seconds: seconds })) || n;
      } catch (err) {
        console.warn('[rate-limit] using memory only:', err.message);
      }
    }
    if (n > max) return true;
  }
  return false;
}
