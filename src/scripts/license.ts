/**
 * Client-side license state. The browser never stores the raw key: after the
 * unlock request the server sets an HttpOnly session cookie, and this module
 * only reads /api/license/status.
 */
export type LicenseStatus = {
  configured: boolean;
  unlocked: boolean;
  environment?: string;
  transient?: boolean;
  code?: string;
  message?: string;
  license?: { displayKey: string | null; expiresAt: string | null; customerEmail: string | null; unlockedAt: string };
};

let status: LicenseStatus | null = null;
let inflight: Promise<LicenseStatus> | null = null;

function publish(s: LicenseStatus) {
  status = s;
  document.documentElement.dataset.license = !s.configured ? 'unconfigured' : s.unlocked ? 'unlocked' : 'locked';
  document.dispatchEvent(new CustomEvent('mg-license', { detail: s }));
}

export const current = () => status;

export function refresh(): Promise<LicenseStatus> {
  if (inflight) return inflight;
  inflight = fetch('/api/license/status', { credentials: 'same-origin', headers: { Accept: 'application/json' } })
    .then(async (r) => (r.ok ? ((await r.json()) as LicenseStatus) : { configured: false, unlocked: false }))
    .catch(() => ({ configured: false, unlocked: false }) as LicenseStatus)
    .then((s) => {
      publish(s);
      inflight = null;
      return s;
    });
  return inflight;
}

export async function unlock(key: string): Promise<{ ok: boolean; code: string; message: string }> {
  try {
    const r = await fetch('/api/license/unlock', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ key }),
    });
    const body = await r.json().catch(() => ({}));
    if (body.ok) await refresh();
    return { ok: !!body.ok, code: body.code || 'unavailable', message: body.message || 'Something went wrong. Please try again.' };
  } catch {
    return { ok: false, code: 'unavailable', message: "We couldn't reach the server. Check your connection and try again." };
  }
}

export async function lock() {
  await fetch('/api/license/lock', { method: 'POST', credentials: 'same-origin' }).catch(() => null);
  return refresh();
}

export function onChange(fn: (s: LicenseStatus) => void) {
  const h = (e: Event) => fn((e as CustomEvent).detail);
  document.addEventListener('mg-license', h);
  if (status) fn(status);
  return () => document.removeEventListener('mg-license', h);
}
