/** @mc-source  Context Window: empty → half → full — text lines stack up inside the brackets from the bottom until no gap is left. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const ys = [18, 14, 10, 6];
const ends = [16, 13.5, 16, 12];

const parts = {
  left: { d: poly([7, 3], [4, 3], [4, 21], [7, 21]) },
  right: { d: poly([17, 3], [20, 3], [20, 21], [17, 21]) },
};
const show = (i, s) => (s === 'full' ? true : s === 'half' ? i < 2 : false);
ys.forEach((y, i) => {
  const st = {};
  for (const s of ['empty', 'half', 'full']) st[s] = { draw: show(i, s) ? 1 : 0, opacity: show(i, s) ? 1 : 0, y: show(i, s) ? 0 : -2 };
  parts[`l${i}`] = { d: line(8, y, ends[i], y), ...st };
});
const up = (from) => Object.fromEntries(ys.map((_, i) => [`l${i}`, { delay: Math.min(0.5, Math.max(0, i - from) * 0.3), span: 0.5, ease: 'out' }]));

export default registerMorpCon(defineMorpCon({
  name: 'context',
  title: 'Context Window',
  category: 'ai',
  tier: 'paid',
  tags: ['context', 'window', 'tokens', 'memory', 'limit', 'length'],
  states: ['empty', 'half', 'full'],
  duration: 560,
  parts,
  transitions: {
    'empty>half': up(0),
    'half>full': { ...up(2), left: { delay: 0.5, span: 0.5, pop: 0.05 }, right: { delay: 0.5, span: 0.5, pop: 0.05 } },
    'full>empty': Object.fromEntries(ys.map((_, i) => [`l${i}`, { delay: (ys.length - 1 - i) * 0.12, span: 0.6 }])),
  },
}));
