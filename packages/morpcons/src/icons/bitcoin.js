/** @mc-source  Bitcoin: idle ↔ mined — the ₿ shrinks into a coin whose rim draws around it, and sparks flash at the edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

// ₿ built around (12, 12) at scale k, so idle (big) and mined (in a coin) morph by numbers.
const f = (n) => Math.round(n * 1000) / 1000;
const B = (k) => {
  const p = (x, y) => `${f(12 + (x - 12) * k)} ${f(12 + (y - 12) * k)}`;
  return {
    b: `M ${p(8.5, 6)} L ${p(13.5, 6)} C ${p(15.4, 6)} ${p(16.5, 7.2)} ${p(16.5, 8.8)} C ${p(16.5, 10.4)} ${p(15.4, 11.6)} ${p(13.5, 11.6)} L ${p(8.5, 11.6)} M ${p(13.5, 11.6)} C ${p(15.7, 11.6)} ${p(17.2, 12.8)} ${p(17.2, 14.8)} C ${p(17.2, 16.6)} ${p(15.8, 18)} ${p(14, 18)} L ${p(8.5, 18)} L ${p(8.5, 6)}`,
    ticks: `M ${p(10.5, 3.5)} L ${p(10.5, 6)} M ${p(13.5, 3.5)} L ${p(13.5, 6)} M ${p(10.5, 18)} L ${p(10.5, 20.5)} M ${p(13.5, 18)} L ${p(13.5, 20.5)}`,
  };
};
const big = B(1);
const small = B(0.68);

const sparks = {};
[-45, 45, 135, 225].forEach((a, i) => {
  const [x1, y1] = polar(12, 12, 9.5, a);
  const [x2, y2] = polar(12, 12, 10.5, a);
  const [x3, y3] = polar(12, 12, 11, a);
  const [x4, y4] = polar(12, 12, 13, a);
  sparks[`s${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, mined: { d: line(x3, y3, x4, y4), opacity: 0 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'bitcoin',
  title: 'Bitcoin',
  category: 'money',
  tier: 'paid',
  tags: ['bitcoin', 'crypto', 'btc', 'blockchain', 'coin'],
  states: ['idle', 'mined'],
  duration: 620,
  parts: {
    rim: { d: circle(12, 12, 9), draw: 0, rotate: -90, mined: { draw: 1, rotate: 0 } },
    b: { d: big.b, mined: { d: small.b } },
    ticks: { d: big.ticks, mined: { d: small.ticks } },
    ...sparks,
  },
  transitions: {
    'idle>mined': {
      b: { span: 0.5, ease: 'out' }, ticks: { span: 0.5, ease: 'out' },
      rim: { delay: 0.2, span: 0.6, ease: 'out' },
      ...Object.fromEntries(Object.keys(sparks).map((k) => [k, { delay: 0.6, span: 0.4, flash: 1, ease: 'out' }])),
    },
    'mined>idle': { rim: { span: 0.5, ease: 'in' }, b: { delay: 0.3, span: 0.7, ease: 'outBack' }, ticks: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
