/** @mc-source  Horse: standing ↔ galloping — the legs swing into a stretched gallop, the head pushes forward and the mane and tail stream back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

const stand = [
  [6, 8.6], [13, 8.6], [15.4, 5.4], [17.4, 2.8, 0], [18.8, 4], [21, 7.6, 0.4], [19.6, 9],
  [17.6, 8.4], [17.2, 11.6], [15.6, 14.4], [7, 14.4], [4.6, 12.6], [4.6, 10],
];
const gallop = [
  [5.6, 9.2], [12.6, 8.6], [15.6, 6], [17.8, 3.6, 0], [19.4, 4.8], [21.4, 8.6, 0.4], [20, 9.8],
  [18, 9.2], [17.2, 12], [15.4, 14.4], [7, 14.8], [4.4, 13.2], [4.2, 10.6],
];
const legs = {
  hindA: [[[6.4, 14.2], [6.4, 17.6], [6.4, 21]], [[6.4, 14.6], [4.4, 17.2], [2.2, 18]]],
  hindB: [[[9.4, 14.4], [9.4, 17.6], [9.4, 21]], [[9.2, 14.8], [7.4, 18.2], [4.8, 20.4]]],
  frontA: [[[13.2, 14.4], [13.2, 17.6], [13.2, 21]], [[13.2, 14.4], [16, 16.6], [18.8, 16]]],
  frontB: [[[16.2, 14.2], [16.2, 17.6], [16.2, 21]], [[15.8, 14.2], [18.6, 16.2], [20.4, 18.8]]],
};
const legParts = Object.fromEntries(Object.entries(legs).map(([k, [a, b]]) => [k, { d: poly(...a), galloping: { d: poly(...b) } }]));

export default registerMorpCon(defineMorpCon({
  name: 'horse',
  title: 'Horse',
  category: 'creatures',
  tier: 'paid',
  tags: ['horse', 'pony', 'farm', 'ride', 'equine'],
  states: ['standing', 'galloping'],
  duration: 600,
  parts: {
    body: { d: blob(stand), galloping: { d: blob(gallop) } },
    eye: { d: circle(18.4, 5.8, 0.8), fill: 1, galloping: { d: circle(19, 6.4, 0.8) } },
    mane: {
      d: `${line(15.2, 5.6, 15.2, 5.6)} ${line(14, 7.4, 14, 7.4)}`,
      opacity: 0,
      galloping: { d: `${line(15.6, 5.8, 12.8, 4.8)} ${line(14.2, 7.6, 11.4, 6.6)}`, opacity: 1 },
    },
    tail: {
      d: blob([[4.8, 10], [3.2, 12], [3, 16]], { closed: false }),
      galloping: { d: blob([[4.4, 10.4], [3, 9.8], [1.8, 11.2]], { closed: false }) },
    },
    ...legParts,
  },
  transitions: {
    'standing>galloping': {
      body: { span: 0.7, ease: 'outBack' },
      eye: { span: 0.7, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(legs).map((k, i) => [k, { delay: i * 0.06, span: 0.75, ease: 'outBack' }])),
      tail: { delay: 0.2, span: 0.8, ease: 'outBack' },
      mane: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'galloping>standing': {
      mane: { span: 0.35 },
      body: { delay: 0.1, span: 0.8 },
      eye: { delay: 0.1, span: 0.8 },
      ...Object.fromEntries(Object.keys(legs).map((k, i) => [k, { delay: 0.1 + i * 0.05, span: 0.75 }])),
      tail: { delay: 0.2, span: 0.8 },
    },
  },
  loops: {
    galloping: (t) => {
      const y = Math.sin(t / 150) * 0.5;
      const o = { y };
      return { body: o, eye: o, mane: o, tail: o, hindA: o, hindB: o, frontA: o, frontB: o };
    },
  },
}));
