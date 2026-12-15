/** @mc-source  Spoiler: hidden ↔ revealed — the blacked-out bars thin into text lines as a few specks scatter off them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const bub = (x1, y1, x2, y2, r = 2, t = 4) => {
  // t = 0 folds the tail away into a small chamfered corner, so tailed and plain bubbles morph.
  const [sx, tx, ty, ey] = t > 0 ? [x1 + t, x1, y2 + t, y2 + t] : [x1 + r, x1 + 0.3 * r, y2 - 0.3 * r, y2 - r];
  return `M ${x2} ${y1 + r} L ${x2} ${y2 - r} A ${r} ${r} 0 0 1 ${x2 - r} ${y2} L ${sx} ${y2} L ${tx} ${ty} L ${x1} ${ey} L ${x1} ${y1 + r} A ${r} ${r} 0 0 1 ${x1 + r} ${y1} L ${x2 - r} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y1 + r} Z`;
};

const specks = {};
[[[11, 7.5], [10, 4.8]], [[16, 7.5], [18.3, 5.4]], [[9, 12.5], [8.3, 15]], [[13, 12.5], [16.5, 14.2]]].forEach(([[x0, y0], [x1, y1]], i) => {
  specks[`s${i}`] = { d: circle(x0, y0, 0.5), fill: 1, opacity: 0, revealed: { d: circle(x1, y1, 0.5) } };
});
const sk = Object.keys(specks);

export default registerMorpCon(defineMorpCon({
  name: 'spoiler',
  title: 'Spoiler',
  category: 'messaging',
  tier: 'paid',
  tags: ['spoiler', 'hidden text', 'reveal', 'blur', 'secret', 'chat'],
  states: ['hidden', 'revealed'],
  duration: 560,
  parts: {
    bubble: { d: bub(3, 3, 21, 17) },
    bar1: { d: rect(7, 6.5, 10, 2, 1), fill: 1, revealed: { d: rect(7, 7.5, 10, 0, 0), fill: 0 } },
    bar2: { d: rect(7, 11.5, 6, 2, 1), fill: 1, revealed: { d: rect(7, 12.5, 6, 0, 0), fill: 0 } },
    ...specks,
  },
  transitions: {
    'hidden>revealed': {
      bar1: { span: 0.6, ease: 'out' }, bar2: { delay: 0.12, span: 0.6, ease: 'out' },
      ...Object.fromEntries(sk.map((k, i) => [k, { delay: i * 0.06, span: 0.75, ease: 'out', flash: 1 }])),
    },
    'revealed>hidden': { bar1: { span: 0.55, ease: 'inOut' }, bar2: { delay: 0.1, span: 0.55, ease: 'inOut' } },
  },
}));
