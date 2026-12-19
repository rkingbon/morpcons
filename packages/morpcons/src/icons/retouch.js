/** @mc-source  Retouch: idle ↔ retouched — blemish dots fade from the portrait and sparkles pop beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle as ring, sparkle } from '../shapes.js';

const dot = (x, y) => ({ d: ring(x, y, 0.5), fill: 1, origin: [x, y], retouched: { opacity: 0, scale: 0 } });
const pop = (o) => ({ origin: o, opacity: 0, scale: 0, retouched: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'retouch',
  title: 'Retouch',
  category: 'camera',
  tier: 'paid',
  tags: ['retouch', 'edit', 'enhance', 'beauty'],
  states: ['idle', 'retouched'],
  duration: 640,
  parts: {
    head: { d: ring(9.5, 9, 4.5) },
    body: { d: 'M 2.5 21.5 A 7 7 0 0 1 16.5 21.5' },
    d1: dot(11.5, 9.6),
    d2: dot(12.4, 11.3),
    d3: dot(10.6, 11.6),
    s1: { d: sparkle(18.5, 5.5, 3.5, 1), fill: 1, ...pop([18.5, 5.5]) },
    s2: { d: sparkle(19.5, 12.5, 2, 0.6), fill: 1, ...pop([19.5, 12.5]) },
  },
  timing: {
    d1: { span: 0.4 }, d2: { delay: 0.08, span: 0.4 }, d3: { delay: 0.16, span: 0.4 },
    s1: { delay: 0.3, span: 0.7, ease: 'outBack' }, s2: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: { 'retouched>idle': { s1: { delay: 0, span: 0.4, ease: 'in' }, s2: { delay: 0, span: 0.4, ease: 'in' }, d1: { delay: 0.4, span: 0.4 }, d2: { delay: 0.48, span: 0.4 }, d3: { delay: 0.56, span: 0.4 } } },
}));
