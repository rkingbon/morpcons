/** @mc-source  Live Chat: offline ↔ online — the status dot lights up and typing dots start to bounce in the bubble. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const bubble = 'M 21 14 A 2 2 0 0 1 19 16 L 7 16 L 3 20 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const D = [18.5, 19];
const xs = [8, 12, 16];

const dots = {};
xs.forEach((x, i) => {
  dots[`d${i}`] = { d: circle(x, 9.5, 1), fill: 1, origin: [x, 9.5], scale: 0, opacity: 0, online: { scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'live-chat',
  title: 'Live Chat',
  category: 'messaging',
  tier: 'paid',
  tags: ['live chat', 'support chat', 'help', 'customer service', 'chat widget', 'agent'],
  states: ['offline', 'online'],
  duration: 520,
  parts: {
    halo: { role: 'mask', d: circle(D[0], D[1], 2.5), fill: 1, maskWidth: 1.6, origin: D },
    bubble: { d: bubble, origin: [12, 10], mask: 'halo' },
    ...dots,
    status: { d: circle(D[0], D[1], 2.5), origin: D, online: { fill: 1 } },
  },
  transitions: {
    'offline>online': {
      status: { span: 0.5, pop: 0.3 },
      ...Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: 0.3 + i * 0.1, span: 0.5, ease: 'outBack' }])),
    },
    'online>offline': {
      ...Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: (2 - i) * 0.08, span: 0.4 }])),
      status: { delay: 0.3, span: 0.7 },
    },
  },
  loops: {
    online: (t) => Object.fromEntries(Object.keys(dots).map((k, i) => [k, { y: -1.4 * Math.max(0, Math.sin(t / 150 - i * 0.9)) }])),
  },
}));
