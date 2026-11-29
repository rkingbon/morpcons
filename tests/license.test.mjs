import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createPolarClient, isConfigured, maskEmail, normalizeKey } from '../src/lib/server/polar-client.js';
import { createSessionToken, readSessionToken, SESSION_TTL_MS } from '../src/lib/server/session.js';
import { createRateLimiter } from '../src/lib/server/ratelimit.js';

const ORG = '11111111-1111-4111-8111-111111111111';
const BENEFIT = '22222222-2222-4222-8222-222222222222';
const OTHER_BENEFIT = '33333333-3333-4333-8333-333333333333';
const KEY_ID = '44444444-4444-4444-8444-444444444444';
const KEY = 'MOTIVEGRIDS-ABCD-EFGH-IJKL';

const license = (over = {}) => ({
  id: KEY_ID, organization_id: ORG, benefit_id: BENEFIT, status: 'granted', key: KEY,
  display_key: '****-IJKL', expires_at: null, customer: { email: 'dana@example.com' }, ...over,
});

/** Fake fetch: `routes(call)` returns { status, json }. Records every call. */
function fakeFetch(routes) {
  const calls = [];
  const fn = async (url, init) => {
    const body = init.body ? JSON.parse(init.body) : null;
    const call = { url, method: init.method, body, auth: init.headers.Authorization };
    calls.push(call);
    const res = routes(call);
    if (res instanceof Error) throw res;
    return { status: res.status, json: async () => res.json };
  };
  fn.calls = calls;
  return fn;
}

const client = (routes) => {
  const fetch = fakeFetch(routes);
  return { polar: createPolarClient({ token: 'polar_oat_test', organizationId: ORG, benefitId: BENEFIT, server: 'sandbox', fetch }), fetch };
};

test('isConfigured requires token and uuid ids', () => {
  assert.equal(isConfigured({ token: 't', organizationId: ORG, benefitId: BENEFIT }), true);
  assert.equal(isConfigured({ token: '', organizationId: ORG, benefitId: BENEFIT }), false);
  assert.equal(isConfigured({ token: 't', organizationId: 'nope', benefitId: BENEFIT }), false);
});

test('normalizeKey trims and rejects junk', () => {
  assert.equal(normalizeKey(`  ${KEY}\n`), KEY);
  assert.equal(normalizeKey('short'), null);
  assert.equal(normalizeKey('has space inside key'), null);
  assert.equal(normalizeKey(42), null);
});

test('validate: granted key sends org + benefit to the sandbox server endpoint and never returns the key', async () => {
  const { polar, fetch } = client(() => ({ status: 200, json: license() }));
  const res = await polar.validate(KEY);
  assert.equal(res.state, 'granted');
  assert.equal(res.license.id, KEY_ID);
  assert.equal(res.license.displayKey, '****-IJKL');
  assert.equal(JSON.stringify(res).includes(KEY), false, 'raw key must not be returned');
  assert.equal(fetch.calls[0].url, 'https://sandbox-api.polar.sh/v1/license-keys/validate');
  assert.deepEqual(fetch.calls[0].body, { key: KEY, organization_id: ORG, benefit_id: BENEFIT });
  assert.equal(fetch.calls[0].auth, 'Bearer polar_oat_test');
});

test('validate: a valid key for another benefit is "wrong_product"', async () => {
  const { polar, fetch } = client((c) => (c.body.benefit_id ? { status: 404, json: { error: 'ResourceNotFound', detail: 'License key not found' } } : { status: 200, json: license({ benefit_id: OTHER_BENEFIT }) }));
  const res = await polar.validate(KEY);
  assert.equal(res.state, 'wrong_product');
  assert.equal(fetch.calls.length, 2);
  assert.equal('benefit_id' in fetch.calls[1].body, false);
});

test('validate: 200 with a mismatched benefit is still rejected', async () => {
  const { polar } = client(() => ({ status: 200, json: license({ benefit_id: OTHER_BENEFIT }) }));
  assert.equal((await polar.validate(KEY)).state, 'wrong_product');
});

test('validate: 404 states are classified from the detail', async () => {
  for (const [detail, state] of [
    ['License key not found', 'not_found'],
    ['License key has expired', 'expired'],
    ['This license key is revoked', 'revoked'],
    ['License key is disabled', 'disabled'],
  ]) {
    const { polar } = client(() => ({ status: 404, json: { error: 'ResourceNotFound', detail } }));
    assert.equal((await polar.validate(KEY)).state, state, detail);
  }
});

test('validate: upstream errors map to safe states', async () => {
  assert.equal((await client(() => ({ status: 401, json: {} })).polar.validate(KEY)).state, 'misconfigured');
  assert.equal((await client(() => ({ status: 429, json: {} })).polar.validate(KEY)).state, 'rate_limited');
  assert.equal((await client(() => ({ status: 500, json: null })).polar.validate(KEY)).state, 'unavailable');
  assert.equal((await client(() => new Error('ECONNRESET')).polar.validate(KEY)).state, 'unavailable');
  const { polar, fetch } = client(() => ({ status: 200, json: license() }));
  assert.equal((await polar.validate('x')).state, 'invalid_format');
  assert.equal(fetch.calls.length, 0, 'invalid keys must not hit Polar');
});

test('check: re-validates by id and enforces status, benefit and expiry', async () => {
  const run = (json, status = 200) => client(() => ({ status, json })).polar.check(KEY_ID, Date.parse('2026-06-01T00:00:00Z'));
  assert.equal((await run(license())).state, 'granted');
  assert.equal((await run(license({ status: 'revoked' }))).state, 'revoked');
  assert.equal((await run(license({ status: 'disabled' }))).state, 'disabled');
  assert.equal((await run(license({ benefit_id: OTHER_BENEFIT }))).state, 'wrong_product');
  assert.equal((await run(license({ expires_at: '2026-01-01T00:00:00Z' }))).state, 'expired');
  assert.equal((await run(license({ expires_at: '2027-01-01T00:00:00Z' }))).state, 'granted');
  assert.equal((await run({ detail: 'nope' }, 404)).state, 'not_found');
  const { polar, fetch } = client(() => ({ status: 200, json: license() }));
  await polar.check(KEY_ID);
  assert.equal(fetch.calls[0].method, 'GET');
  assert.equal(fetch.calls[0].url, `https://sandbox-api.polar.sh/v1/license-keys/${KEY_ID}`);
  assert.equal((await polar.check('../../etc')).state, 'not_found');
});

test('session tokens: round trip, tamper, expiry, weak secret', () => {
  const secret = 'x'.repeat(40);
  const now = Date.now();
  const token = createSessionToken({ kid: KEY_ID, dk: '****-IJKL' }, secret, now);
  assert.equal(token.includes(KEY), false);
  const data = readSessionToken(token, secret, now + 1000);
  assert.equal(data.kid, KEY_ID);
  assert.equal(readSessionToken(token, 'y'.repeat(40), now), null, 'wrong secret');
  const [p, s] = token.split('.');
  const forged = Buffer.from(JSON.stringify({ ...data, kid: 'other' })).toString('base64url');
  assert.equal(readSessionToken(`${forged}.${s}`, secret, now), null, 'tampered payload');
  assert.equal(readSessionToken(`${p}.${s}x`, secret, now), null, 'tampered signature');
  assert.equal(readSessionToken(token, secret, now + SESSION_TTL_MS + 1), null, 'expired');
  assert.throws(() => createSessionToken({ kid: KEY_ID }, 'short'));
});

test('rate limiter blocks after the limit and resets after the window', () => {
  const rl = createRateLimiter({ limit: 3, windowMs: 1000 });
  const t0 = 1_000_000;
  assert.equal(rl.take('ip', t0).allowed, true);
  rl.take('ip', t0);
  rl.take('ip', t0);
  const blocked = rl.take('ip', t0 + 10);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfter >= 1);
  assert.equal(rl.take('other', t0).allowed, true, 'separate keys');
  assert.equal(rl.take('ip', t0 + 1001).allowed, true, 'window reset');
});

test('maskEmail hides most of the local part', () => {
  assert.equal(maskEmail('dana@example.com'), 'da••@example.com');
  assert.equal(maskEmail('nope'), null);
});
