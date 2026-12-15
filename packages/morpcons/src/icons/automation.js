/** @mc-source  Automation: off ↔ on — the dim bolt inside the cog strikes bright and the cog starts turning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar, polygon } from '../shapes.js';

const pts = [];
for (let i = 0; i < 8; i++) {
  const a = -90 + i * 45;
  pts.push(polar(12, 12, 7.2, a - 14), polar(12, 12, 9.6, a - 8), polar(12, 12, 9.6, a + 8), polar(12, 12, 7.2, a + 14));
}
const gear = polygon(...pts);
const bolt = polygon([12.8, 7], [8.8, 12.8], [11.8, 12.8], [11.2, 17], [15.2, 11.2], [12.2, 11.2]);

export default registerMorpCon(defineMorpCon({
  name: 'automation',
  title: 'Automation',
  category: 'ai',
  tier: 'free',
  tags: ['automation', 'auto', 'gear', 'bolt', 'rules', 'zap'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    gear: { d: gear, on: { rotate: 22.5 } },
    bolt: { d: bolt, opacity: 0.4, on: { opacity: 1, fill: 1 } },
  },
  loops: {
    on: (t) => ({ gear: { rotate: t * 0.04 } }),
  },
  transitions: {
    'off>on': { bolt: { span: 0.5, pop: 0.3, ease: 'out' }, gear: { delay: 0.2, span: 0.8, ease: 'in' } },
    'on>off': { bolt: { span: 0.6 }, gear: { ease: 'out' } },
  },
}));
