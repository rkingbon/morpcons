/** @mc-source  Background Blur: off ↔ on — the space behind the person dissolves into soft dots that pop in from the edges. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const spots = [[6, 8.5, 1], [6, 13.5, 1], [18, 8.5, 1], [18, 13.5, 1]];
const dots = {};
spots.forEach(([x, y, r], i) => {
  dots[`s${i}`] = { d: circle(x, y, r), fill: 1, origin: [x, y], scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'background-blur',
  title: 'Background Blur',
  category: 'messaging',
  tier: 'paid',
  tags: ['background blur', 'virtual background', 'video call', 'blur', 'privacy', 'webcam'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    frame: { d: rect(2.5, 3.5, 19, 17, 2.5) },
    head: { d: circle(12, 10.5, 2.5), origin: [12, 10.5] },
    shoulders: { d: 'M 7.5 20.5 A 4.5 4 0 0 1 16.5 20.5', origin: [12, 20.5] },
    ...dots,
  },
  transitions: {
    'off>on': Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: [0, 0.2, 0.1, 0.3][i], span: 0.6, ease: 'outBack' }])),
    'on>off': Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: i * 0.08, span: 0.6 }])),
  },
}));
