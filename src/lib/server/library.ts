import type { APIContext } from 'astro';
import { entitlement } from './license';

export async function canViewPro(context: Pick<APIContext, 'cookies'>) {
  return (await entitlement(context, { fresh: true })).unlocked;
}
