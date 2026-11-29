/**
 * Minimal Polar client for license-key entitlement checks.
 *
 * Uses the organization-token endpoints (server only):
 *   POST /v1/license-keys/validate   — validate a raw key for our org + benefit
 *   GET  /v1/license-keys/{id}       — re-check an already validated key by id
 *
 * Polar answers 404 for keys that are unknown, revoked, disabled or expired and
 * for keys that don't match the given benefit. To tell "wrong product" apart we
 * retry without benefit_id; for the other states we read the 404 `detail`
 * (best effort — Polar does not document the exact strings).
 *
 * The raw key is only ever sent to Polar. It is never logged or returned.
 */

export const POLAR_BASES = {
  production: 'https://api.polar.sh',
  sandbox: 'https://sandbox-api.polar.sh',
};

/** @typedef {'granted'|'not_found'|'expired'|'revoked'|'disabled'|'wrong_product'|'invalid_format'|'rate_limited'|'unavailable'|'misconfigured'} LicenseState */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isConfigured(cfg) {
  return Boolean(cfg && cfg.token && cfg.organizationId && cfg.benefitId && UUID.test(cfg.organizationId) && UUID.test(cfg.benefitId));
}

/** Basic shape check before we spend a Polar request. */
export function normalizeKey(raw) {
  if (typeof raw !== 'string') return null;
  const key = raw.trim();
  if (key.length < 8 || key.length > 200) return null;
  if (!/^[\x21-\x7e]+$/.test(key)) return null;
  return key;
}

function classify404(detail) {
  const d = String(detail || '').toLowerCase();
  if (d.includes('expire')) return 'expired';
  if (d.includes('revoke')) return 'revoked';
  if (d.includes('disable')) return 'disabled';
  return 'not_found';
}

/** Public, non-sensitive summary of a license. Never includes the raw key. */
export function summarize(license) {
  return {
    id: license.id,
    displayKey: license.display_key || null,
    status: license.status || 'granted',
    benefitId: license.benefit_id,
    expiresAt: license.expires_at || null,
    customerEmail: license.customer && license.customer.email ? maskEmail(license.customer.email) : null,
  };
}

export function maskEmail(email) {
  const [user, domain] = String(email).split('@');
  if (!domain) return null;
  return `${user.slice(0, 2)}${'•'.repeat(Math.max(1, Math.min(6, user.length - 2)))}@${domain}`;
}

/**
 * @param {{ token: string, organizationId: string, benefitId: string, server?: 'sandbox'|'production', base?: string, fetch?: typeof fetch, timeoutMs?: number }} cfg
 */
export function createPolarClient(cfg) {
  const base = (cfg.base || POLAR_BASES[cfg.server || 'sandbox']).replace(/\/$/, '');
  const doFetch = cfg.fetch || fetch;
  const timeoutMs = cfg.timeoutMs || 8000;

  async function call(method, path, body) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await doFetch(base + path, {
        method,
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: ctrl.signal,
      });
      let json = null;
      try {
        json = await res.json();
      } catch {
        json = null;
      }
      return { status: res.status, json };
    } catch {
      return { status: 0, json: null };
    } finally {
      clearTimeout(timer);
    }
  }

  function failure(status, json) {
    if (status === 0) return { state: 'unavailable' };
    if (status === 401 || status === 403) return { state: 'misconfigured' };
    if (status === 422) return { state: 'invalid_format' };
    if (status === 429) return { state: 'rate_limited' };
    if (status === 404) return { state: classify404(json && json.detail) };
    return { state: 'unavailable' };
  }

  return {
    /**
     * Validate a raw key. Resolves to { state, license? }.
     * @returns {Promise<{ state: LicenseState, license?: ReturnType<typeof summarize> }>}
     */
    async validate(rawKey) {
      const key = normalizeKey(rawKey);
      if (!key) return { state: 'invalid_format' };
      const scoped = await call('POST', '/v1/license-keys/validate', {
        key,
        organization_id: cfg.organizationId,
        benefit_id: cfg.benefitId,
      });
      if (scoped.status === 200 && scoped.json) {
        if (scoped.json.benefit_id !== cfg.benefitId || scoped.json.organization_id !== cfg.organizationId) {
          return { state: 'wrong_product' };
        }
        return { state: 'granted', license: summarize(scoped.json) };
      }
      if (scoped.status !== 404) return failure(scoped.status, scoped.json);

      // 404 with our benefit: is it a valid key for a *different* product of this org?
      const unscoped = await call('POST', '/v1/license-keys/validate', {
        key,
        organization_id: cfg.organizationId,
      });
      if (unscoped.status === 200 && unscoped.json && unscoped.json.benefit_id !== cfg.benefitId) {
        return { state: 'wrong_product' };
      }
      return failure(404, scoped.json);
    },

    /**
     * Re-check a previously validated key by id (no raw key needed).
     * @returns {Promise<{ state: LicenseState, license?: ReturnType<typeof summarize> }>}
     */
    async check(id, now = Date.now()) {
      if (!UUID.test(String(id))) return { state: 'not_found' };
      const res = await call('GET', `/v1/license-keys/${encodeURIComponent(id)}`);
      if (res.status !== 200 || !res.json) return failure(res.status, res.json);
      const k = res.json;
      if (k.organization_id && k.organization_id !== cfg.organizationId) return { state: 'wrong_product' };
      if (k.benefit_id !== cfg.benefitId) return { state: 'wrong_product' };
      if (k.status === 'revoked') return { state: 'revoked' };
      if (k.status === 'disabled') return { state: 'disabled' };
      if (k.status !== 'granted') return { state: 'not_found' };
      if (k.expires_at && Date.parse(k.expires_at) <= now) return { state: 'expired' };
      return { state: 'granted', license: summarize(k) };
    },
  };
}

/** Human messages for each state, shown in the unlock dialog. */
export const STATE_MESSAGES = {
  granted: 'License verified. The full collection is unlocked.',
  not_found: "We couldn't find that key. Check for typos, or copy it again from your Polar customer portal.",
  expired: 'This key has expired. Visit your Polar customer portal to renew or contact support.',
  revoked: 'This key has been revoked (for example after a refund). Contact support if this is unexpected.',
  disabled: 'This key has been disabled. Contact support to re-enable it.',
  wrong_product: 'This key is valid, but for a different product. Use the key from your MotiveGrids purchase.',
  invalid_format: "That doesn't look like a license key. Paste the full key from your Polar customer portal.",
  rate_limited: 'Too many attempts. Please wait a few minutes and try again.',
  unavailable: "We couldn't reach the license server. Please try again shortly.",
  misconfigured: 'License checks are temporarily unavailable on this site. Please contact support.',
};
