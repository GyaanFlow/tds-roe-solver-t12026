// Client for the T3 GA7 helper hub (tds-roe-solver-api-t12026, route prefix /t3ga7). The hub generates the deployable files for
// the cloud questions; the portal never depends on it, so every call has a hard time limit and a local fallback.
import { normalizeEmail } from './utils.js';

// An origin is only used when its /t3ga7/health really says ok, so a mirror that has not been updated yet (404) is skipped.
export const T3GA7_ORIGINS = [
  'https://tds-roe-solver-api-t12026.onrender.com',
  'https://23f1000805-tds-roe-solver-api-t12026.hf.space',
];

// Free hosts sleep when idle. Tests replace these so nothing really waits.
export const hooks = { probeMs: 7000, budgetMs: 8000 };

const emailOk = (email) => /^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(email);

/** `/t3ga7/<email>/...` with the email trimmed, lower-cased and URL-encoded exactly like the exam seeds it. */
export function t3ga7Path(email, suffix = '') {
  const normalized = normalizeEmail(email);
  if (!normalized || normalized.length > 254 || !emailOk(normalized)) throw new Error('A valid exam email is required.');
  return `/t3ga7/${encodeURIComponent(normalized)}${suffix}`;
}

export const healthUrl = (origin = T3GA7_ORIGINS[0]) => `${origin}/t3ga7/health`;
export const fileUrl = (email, question, name, origin = T3GA7_ORIGINS[0]) => origin + t3ga7Path(email, `/files/${question}/${name}`);

const withTimeout = (ms) => (typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined);

/** Starts waking every origin without waiting for them (a sleeping free host needs 30 to 60 seconds). Never throws. */
export function wakeHub(fetchImpl = globalThis.fetch) {
  if (typeof fetchImpl !== 'function' || globalThis.__TDS_NO_HUB__) return;
  for (const origin of T3GA7_ORIGINS) {
    try {
      Promise.resolve(fetchImpl(healthUrl(origin), { cache: 'no-store', signal: withTimeout(60000) })).catch(() => {});
    } catch { /* offline or blocked: the guide still works without the hub */ }
  }
}

/** The first origin whose health check says ok, or null after `hooks.probeMs`. Never throws. */
export async function pickOrigin(fetchImpl = globalThis.fetch) {
  if (typeof fetchImpl !== 'function') return null;
  const probes = T3GA7_ORIGINS.map(async (origin) => {
    const response = await fetchImpl(healthUrl(origin), { cache: 'no-store', signal: withTimeout(hooks.probeMs) });
    const body = response?.ok ? await response.json() : null;
    if (!body || body.status !== 'ok' || body.service !== 't3ga7') throw new Error('not ready');
    return origin;
  });
  try {
    return await Promise.any(probes);
  } catch {
    return null;
  }
}

/**
 * One hub question (for example "q7") as JSON, or null when the hub is asleep, offline, slow, or answers with something that
 * is not an object. The whole attempt is limited to `hooks.budgetMs`.
 */
// One health check is shared by all eleven questions: a healthy origin is remembered for five minutes, and after a failed
// check the hub is skipped for a short cooldown, so a sleeping server costs the page one wait, not eleven.
let remembered = { origin: null, at: 0, pending: null, downUntil: 0 };
export const resetHub = () => { remembered = { origin: null, at: 0, pending: null, downUntil: 0 }; };

async function currentOrigin(fetchImpl) {
  const now = Date.now();
  if (remembered.origin && now - remembered.at < 300000) return remembered.origin;
  if (now < remembered.downUntil) return null;
  remembered.pending ??= pickOrigin(fetchImpl).then((origin) => {
    if (origin) remembered = { origin, at: Date.now(), pending: null, downUntil: 0 };
    else remembered = { origin: null, at: 0, pending: null, downUntil: Date.now() + (hooks.cooldownMs ?? 30000) };
    return origin;
  });
  return remembered.pending;
}

export async function hubAnswers(email, question, fetchImpl = globalThis.fetch) {
  if (globalThis.__TDS_NO_HUB__) return null; // set by the test suite so tests never use the network
  const attempt = (async () => {
    const origin = await currentOrigin(fetchImpl);
    if (!origin) return null;
    const response = await fetchImpl(origin + t3ga7Path(email, `/answers/${question}`), { cache: 'no-store', signal: withTimeout(hooks.budgetMs) });
    if (!response?.ok) { remembered.origin = null; return null; }
    const body = await response.json();
    return body && typeof body === 'object' && !Array.isArray(body) ? { ...body, origin } : null;
  })().catch(() => null);
  let timer;
  const limit = new Promise((resolve) => { timer = setTimeout(() => resolve(null), hooks.budgetMs); });
  try {
    return await Promise.race([attempt, limit]);
  } finally {
    clearTimeout(timer);
  }
}
