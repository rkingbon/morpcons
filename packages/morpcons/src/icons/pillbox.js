/** @mc-source  Pill Organizer: full → empty — the compartment lids flip open one by one and each pill vanishes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const edges = [3, 9, 15, 21];
const parts = {
  box: { d: 'M 3 10 L 3 18 A 2 2 0 0 0 5 20 L 19 20 A 2 2 0 0 0 21 18 L 21 10' },
};
const lids = [];
const pills = [];
for (let i = 0; i < 3; i++) {
  const x0 = edges[i], x1 = edges[i + 1];
  const cx = (x0 + x1) / 2;
  if (i > 0) parts[`div${i}`] = { d: line(x0, 10, x0, 20) };
  parts[`lid${i}`] = { d: line(x0, 10, x1, 10), origin: [x0, 10], empty: { rotate: -45 } };
  parts[`pill${i}`] = { d: circle(cx, 15, 1.4), fill: 1, origin: [cx, 15], empty: { scale: 0, opacity: 0 } };
  lids.push(`lid${i}`);
  pills.push(`pill${i}`);
}

export default registerMorpCon(defineMorpCon({
  name: 'pillbox',
  title: 'Pill Organizer',
  category: 'health',
  tier: 'paid',
  tags: ['pillbox', 'organizer', 'weekly', 'medication', 'reminder'],
  states: ['full', 'empty'],
  duration: 640,
  parts,
  transitions: {
    'full>empty': {
      ...Object.fromEntries(lids.map((k, i) => [k, { delay: i * 0.15, span: 0.5, ease: 'outBack' }])),
      ...Object.fromEntries(pills.map((k, i) => [k, { delay: 0.25 + i * 0.15, span: 0.4, ease: 'in' }])),
    },
    'empty>full': {
      ...Object.fromEntries(pills.map((k, i) => [k, { delay: i * 0.12, span: 0.4, ease: 'outBack' }])),
      ...Object.fromEntries(lids.map((k, i) => [k, { delay: 0.3 + i * 0.12, span: 0.4, ease: 'inOut' }])),
    },
  },
}));
