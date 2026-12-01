/** @mc-source  Snake: coiled ↔ striking — the coil unwinds into a forward S-curve and the forked tongue flicks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, polar } from '../shapes.js';

// Body: one open stroke, 9 points from the tail to the neck.
const coil = [
  ...Array.from({ length: 9 }, (_, i) => polar(10, 15, 0.8 + i * 0.72, 304 + i * 52)),
  [17.6, 11.6], [17, 8.6],
];
const strike = [[2.6, 19.6], [4, 17], [6, 16.4], [8, 17.6], [10, 19], [12, 18.2], [13, 15.6], [12, 13], [11.2, 10.6], [12, 8.4], [14.4, 7.4]];

// Head: an oval just past the neck, pointing along `deg`; tongue: a fork in front of it.
const at = ([x, y], deg, dx, dy) => {
  const a = (deg * Math.PI) / 180;
  return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)];
};
const head = (neck, deg) => blob(ellipsePts(0, 0, 2.6, 1.9, 8).map(([x, y]) => at(neck, deg, x + 2.2, y)));
const tongue = (neck, deg) => {
  const [a, b, c, d] = [at(neck, deg, 4.8, 0), at(neck, deg, 6.2, 0), at(neck, deg, 7.2, -0.9), at(neck, deg, 7.2, 0.9)];
  return `M ${a} L ${b} L ${c} M ${b} L ${d}`.replace(/,/g, ' ');
};
const C_NECK = [17, 8.6], C_DEG = -80;
const S_NECK = [14.4, 7.4], S_DEG = -4;

export default registerMorpCon(defineMorpCon({
  name: 'snake',
  title: 'Snake',
  category: 'creatures',
  tier: 'paid',
  tags: ['snake', 'serpent', 'reptile', 'python', 'danger'],
  states: ['coiled', 'striking'],
  duration: 620,
  parts: {
    body: { d: blob(coil, { closed: false }), striking: { d: blob(strike, { closed: false }) } },
    head: { d: head(C_NECK, C_DEG), striking: { d: head(S_NECK, S_DEG) } },
    tongue: { d: tongue(C_NECK, C_DEG), draw: 0, striking: { d: tongue(S_NECK, S_DEG), draw: 1 } },
  },
  transitions: {
    'coiled>striking': {
      body: { span: 0.75, ease: 'outBack' },
      head: { span: 0.75, ease: 'outBack' },
      tongue: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'striking>coiled': {
      tongue: { span: 0.25 },
      body: { delay: 0.1, span: 0.9, ease: 'inOut' },
      head: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
  },
  loops: {
    striking: (t) => ({ tongue: { opacity: (t % 900) < 600 ? 1 : 0 } }),
  },
}));
