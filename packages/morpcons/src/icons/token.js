/** @mc-source  Token Count: low ↔ high — the single hex chip tucks into a honeycomb as two more chips pop in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

// pointy-top hexagon
const hex = (cx, cy, r) => polygon(...[0, 1, 2, 3, 4, 5].map((i) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}));
const r = 4.2;
const TOP = [12, 7.6];
const BL = [7, 16.26];
const BR = [17, 16.26];

export default registerMorpCon(defineMorpCon({
  name: 'token',
  title: 'Token Count',
  category: 'ai',
  tier: 'paid',
  tags: ['tokens', 'count', 'usage', 'quota', 'cost', 'limit'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    main: { d: hex(12, 12, 8.5), high: { d: hex(TOP[0], TOP[1], r) } },
    left: { d: hex(BL[0], BL[1], r), origin: BL, scale: 0, opacity: 0, high: { scale: 1, opacity: 1 } },
    right: { d: hex(BR[0], BR[1], r), origin: BR, scale: 0, opacity: 0, high: { scale: 1, opacity: 1 } },
  },
  timing: {
    main: { span: 0.55, ease: 'inOut' },
    left: { delay: 0.35, span: 0.55, ease: 'outBack' },
    right: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'high>low': { left: { delay: 0, span: 0.4, ease: 'in' }, right: { delay: 0.05, span: 0.4, ease: 'in' }, main: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
