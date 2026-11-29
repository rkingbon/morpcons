/** @mc-source  Count: the number tweens from the old value to the new one. */
import { defineTextEffect, registerTextEffect } from '../text.js';

const decimals = (n) => (Number.isFinite(n) ? (String(n).split('.')[1] || '').length : 0);
const easeOut = (p) => 1 - Math.pow(1 - p, 3);

export default registerTextEffect(defineTextEffect({
  name: 'count',
  title: 'Count up',
  category: 'numbers',
  tier: 'free',
  tags: ['counter', 'count up', 'number', 'stats', 'tween', 'kpi'],
  duration: 900,
  samples: [1284, 2950, 742, 12030],
  set(ctx, { to, fromValue, toValue, animate }) {
    const v = ctx.vis;
    if (!animate || typeof toValue !== 'number' || typeof fromValue !== 'number') {
      v.textContent = to;
      return;
    }
    const d = ctx.duration();
    const dec = Math.max(decimals(fromValue), decimals(toValue));
    const k = Math.pow(10, dec);
    ctx.loop((t) => {
      const p = Math.min(1, t / d);
      const x = Math.round((fromValue + (toValue - fromValue) * easeOut(p)) * k) / k;
      v.textContent = p < 1 ? ctx.format(x) : to;
      return p < 1;
    });
  },
}));
