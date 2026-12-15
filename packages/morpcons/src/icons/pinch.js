/** @mc-source  Pinch: open ↔ pinched — two fingertips slide along the diagonal and meet, the arrows following them in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

// chevron with its apex at (x, y), arms going back along -s (s > 0 points down-right)
const chev = (x, y, s) => poly([x - s, y], [x, y], [x, y - s]);

export default registerMorpCon(defineMorpCon({
  name: 'pinch',
  title: 'Pinch',
  category: 'cursors',
  tier: 'paid',
  tags: ['pinch', 'zoom gesture', 'two fingers', 'touch', 'shrink', 'gesture'],
  states: ['open', 'pinched'],
  duration: 600,
  parts: {
    a: { d: circle(5.5, 5.5, 2.5), pinched: { d: circle(9.8, 9.8, 2), fill: 1 } },
    b: { d: circle(18.5, 18.5, 2.5), pinched: { d: circle(14.2, 14.2, 2), fill: 1 } },
    // inner arrows (open) slide in and fade, outer arrows (pinched) follow the fingertips in
    ia: { d: chev(10, 10, 2.5), pinched: { d: chev(11.5, 11.5, 0.5), opacity: 0 } },
    ib: { d: chev(14, 14, -2.5), pinched: { d: chev(12.5, 12.5, -0.5), opacity: 0 } },
    oa: { d: chev(3, 3, 1), opacity: 0, pinched: { d: chev(6, 6, 2.5), opacity: 1 } },
    ob: { d: chev(21, 21, -1), opacity: 0, pinched: { d: chev(18, 18, -2.5), opacity: 1 } },
  },
  transitions: {
    'open>pinched': {
      ia: { span: 0.4, ease: 'in' },
      ib: { span: 0.4, ease: 'in' },
      a: { delay: 0.1, span: 0.65, ease: 'inOut' },
      b: { delay: 0.1, span: 0.65, ease: 'inOut' },
      oa: { delay: 0.45, span: 0.55, ease: 'out' },
      ob: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'pinched>open': {
      oa: { span: 0.35, ease: 'in' },
      ob: { span: 0.35, ease: 'in' },
      a: { delay: 0.15, span: 0.6, ease: 'out' },
      b: { delay: 0.15, span: 0.6, ease: 'out' },
      ia: { delay: 0.5, span: 0.5, ease: 'outBack' },
      ib: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
  },
}));
