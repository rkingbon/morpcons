/** @mc-source  Rank: low ↔ high — the faint chevron stripes above the first light up one by one, stacking the rank from one stripe to three. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const chev = (y) => poly([5, y + 4.5], [12, y], [19, y + 4.5]);
const ghost = { opacity: 0.22, high: { opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'rank',
  title: 'Rank',
  category: 'community',
  tier: 'paid',
  tags: ['rank', 'level', 'rank up', 'military', 'progress', 'status'],
  states: ['low', 'high'],
  duration: 720,
  parts: {
    one: { d: chev(15) },
    two: { d: chev(10), ...ghost, high: { d: chev(10), opacity: 1 } },
    three: { d: chev(5), ...ghost, high: { d: chev(5), opacity: 1 } },
  },
  timing: { two: { span: 0.55, ease: 'outBack' }, three: { delay: 0.3, span: 0.6, ease: 'outBack' } },
  transitions: { 'high>low': { three: { delay: 0, span: 0.5 }, two: { delay: 0.25, span: 0.6 } } },
}));
