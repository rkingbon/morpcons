/** @mc-source  Masonry: idle ↔ reflowed — uneven tiles in two columns shift and repack into three tighter columns. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const t = (x, y, w, h) => rect(x, y, w, h, 1.5);
const W2 = 7.5, X2 = [3, 13.5];
const W3 = 4.67, X3 = [3, 9.67, 16.33];

export default registerMorpCon(defineMorpCon({
  name: 'masonry',
  title: 'Masonry',
  category: 'layout',
  tier: 'paid',
  tags: ['masonry', 'pinterest', 'grid', 'tiles', 'gallery', 'layout'],
  states: ['idle', 'reflowed'],
  duration: 680,
  parts: {
    t1: { d: t(X2[0], 3, W2, 9), reflowed: { d: t(X3[0], 3, W3, 10) } },
    t2: { d: t(X2[1], 3, W2, 5), reflowed: { d: t(X3[1], 3, W3, 6) } },
    t3: { d: t(X2[0], 14.5, W2, 6.5), reflowed: { d: t(X3[2], 3, W3, 8.5) } },
    t4: { d: t(X2[1], 10.5, W2, 10.5), reflowed: { d: t(X3[1], 11.5, W3, 9.5) } },
  },
  timing: {
    t1: { span: 0.85, ease: 'inOut' },
    t2: { delay: 0.05, span: 0.85, ease: 'inOut' },
    t3: { delay: 0.1, span: 0.85, ease: 'inOut' },
    t4: { delay: 0.15, span: 0.85, ease: 'inOut' },
  },
}));
