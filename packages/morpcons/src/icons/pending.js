/** @mc-source  Pending: pending ↔ done — the slowly turning dashed circle closes into a solid ring and a check draws inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly } from '../shapes.js';

const N = 8;
const dash = (i) => ({
  d: arc(12, 12, 9, i * 45 + 14, i * 45 + 31),
  origin: [12, 12],
  done: { d: arc(12, 12, 9, i * 45, i * 45 + 45) },
});
const dashes = Object.fromEntries(Array.from({ length: N }, (_, i) => [`d${i}`, dash(i)]));

export default registerMorpCon(defineMorpCon({
  name: 'pending',
  title: 'Pending',
  category: 'alerts',
  tier: 'paid',
  tags: ['pending', 'waiting', 'in progress', 'status', 'queued', 'awaiting'],
  states: ['pending', 'done'],
  duration: 640,
  parts: {
    ...dashes,
    check: { d: poly([7.8, 12.3], [10.8, 15.3], [16.3, 9.3]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    pending: (t) => {
      const r = { rotate: t * 0.06 };
      return Object.fromEntries(Object.keys(dashes).map((k) => [k, r]));
    },
  },
  timing: {
    ...Object.fromEntries(Object.keys(dashes).map((k) => [k, { span: 0.6, ease: 'inOut' }])),
    check: { delay: 0.45, span: 0.55, ease: 'out' },
  },
}));
