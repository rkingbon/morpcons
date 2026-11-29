import type { APIRoute } from 'astro';
import { entitlement, environment, json, licensingEnabled, message } from '../../../lib/server/license';

export const prerender = false;

/** Current visitor's license status. Never returns the raw key. */
export const GET: APIRoute = async (ctx) => {
  if (!licensingEnabled) return json({ configured: false, unlocked: false, environment });
  const ent = await entitlement(ctx);
  if (!ent.session) return json({ configured: true, unlocked: false, environment });
  if (ent.unlocked) {
    return json({
      configured: true,
      unlocked: true,
      environment,
      transient: 'transient' in ent ? ent.transient : false,
      license: {
        displayKey: ent.session.dk,
        expiresAt: 'license' in ent && ent.license ? ent.license.expiresAt : ent.session.lexp,
        customerEmail: 'license' in ent && ent.license ? ent.license.customerEmail : null,
        unlockedAt: new Date(ent.session.iat).toISOString(),
      },
    });
  }
  return json({ configured: true, unlocked: false, environment, code: ent.state, message: ent.state ? message(ent.state) : undefined });
};
