/** @mc-source  Order Status: placed → packed → shipped → delivered — the connector grows to the next step, which swells into a filled dot as the marker slides over it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const X = [4, 9.33, 14.67, 20];
const Y = 14;
const S = ['placed', 'packed', 'shipped', 'delivered'];
// Step i is reached from state i on: big dot; before that a small dot.
const step = (i) => {
  const p = { d: circle(X[i], Y, i === 0 ? 2 : 1), fill: 1 };
  S.forEach((s, k) => { p[s] = { d: circle(X[i], Y, k >= i ? 2 : 1) }; });
  return p;
};
const caret = (x) => poly([x - 2, 6.5], [x, 8.5], [x + 2, 6.5]);

export default registerMorpCon(defineMorpCon({
  name: 'order-status',
  title: 'Order Status',
  category: 'shipping',
  tier: 'free',
  tags: ['order status', 'progress', 'steps', 'fulfillment', 'stepper'],
  states: S,
  duration: 520,
  parts: {
    track: { d: line(X[0], Y, X[0], Y), ...Object.fromEntries(S.map((s, k) => [s, { d: line(X[0], Y, X[k], Y) }])) },
    s0: step(0), s1: step(1), s2: step(2), s3: step(3),
    marker: { d: caret(X[0]), ...Object.fromEntries(S.map((s, k) => [s, { d: caret(X[k]) }])) },
  },
  timing: {
    track: { span: 0.6, ease: 'inOut' },
    marker: { span: 0.7, ease: 'outBack' },
    s0: { delay: 0.45, span: 0.55, ease: 'outBack' }, s1: { delay: 0.45, span: 0.55, ease: 'outBack' },
    s2: { delay: 0.45, span: 0.55, ease: 'outBack' }, s3: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'shipped>delivered': { track: { span: 0.6 }, marker: { span: 0.7, ease: 'outBack' }, s3: { delay: 0.45, span: 0.55, ease: 'outBack', pop: 0.25 } },
    'delivered>placed': { track: { span: 0.7 }, marker: { span: 0.8, ease: 'inOut' }, s1: { delay: 0.3, span: 0.6 }, s2: { delay: 0.3, span: 0.6 }, s3: { delay: 0.3, span: 0.6 } },
  },
}));
