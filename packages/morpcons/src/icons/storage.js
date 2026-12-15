/** @mc-source  Storage: low → high → full — the capacity bar fills block by block from left to right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const xs = [5.5, 11, 16.5];
const lit = { low: 1, high: 2, full: 3 };
const states = Object.keys(lit);

const blocks = {};
xs.forEach((x, i) => {
  const part = { d: rect(x, 10, 2, 4, 0.5), fill: 1, origin: [x + 1, 12] };
  for (const s of states) part[s] = i < lit[s] ? { scale: 1, opacity: 1 } : { scale: 0.3, opacity: 0 };
  blocks[`b${i}`] = part;
});
const keys = Object.keys(blocks);
const fill = (from) => Object.fromEntries(keys.map((k, i) => [k, { delay: Math.max(0, i - from) * 0.18, span: 0.55, ease: 'outBack' }]));
const drain = Object.fromEntries(keys.map((k, i) => [k, { delay: (2 - i) * 0.12, span: 0.5, ease: 'in' }]));

export default registerMorpCon(defineMorpCon({
  name: 'storage',
  title: 'Storage',
  category: 'hardware',
  tier: 'paid',
  tags: ['storage', 'disk space', 'capacity', 'usage', 'quota', 'drive'],
  states,
  duration: 520,
  parts: {
    bar: { d: rect(2, 7, 20, 10, 2.5) },
    ...blocks,
  },
  transitions: {
    'low>high': fill(1),
    'high>full': { ...fill(2), bar: { delay: 0.4, span: 0.6, shake: 0.6 } },
    'full>low': drain,
    'low>full': fill(1),
    'full>high': drain,
    'high>low': drain,
  },
}));
