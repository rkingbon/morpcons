/** @mc-source  Black Hole: idle ↔ pulling — the rings around the dark center tighten, lengthen and spiral inward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'black-hole',
  title: 'Black Hole',
  category: 'lab',
  tier: 'paid',
  tags: ['black-hole', 'gravity', 'space', 'singularity', 'cosmos'],
  states: ['idle', 'pulling'],
  duration: 620,
  parts: {
    center: { d: circle(12, 12, 2.4), fill: 1 },
    inner: { d: arc(12, 12, 6, -20, 220), pulling: { d: arc(12, 12, 5.4, -60, 230), rotate: 40 } },
    outer: { d: arc(12, 12, 9.2, 150, 360), pulling: { d: arc(12, 12, 8.2, 110, 370), rotate: 20 } },
  },
  loops: {
    pulling: (t) => ({ inner: { rotate: t * 0.24 }, outer: { rotate: t * 0.12 }, center: { scale: 1 + 0.08 * Math.sin(t / 220) } }),
  },
  transitions: {
    'idle>pulling': { center: { pop: 0.2, span: 0.5 }, inner: { ease: 'in' }, outer: { ease: 'in', delay: 0.1, span: 0.9 } },
    'pulling>idle': { inner: { ease: 'out' }, outer: { ease: 'out' } },
  },
}));
