/** @mc-source  Message: idle → typing → sent — three dots bounce inside the bubble, then a check lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const xs = [8, 12, 16];

const dots = {};
xs.forEach((x, i) => {
  dots[`d${i}`] = { d: circle(x, 10, 1), fill: 1, origin: [x, 10], scale: 0, opacity: 0, typing: { scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'message',
  title: 'Message',
  category: 'communication',
  tier: 'free',
  tags: ['message', 'chat', 'typing', 'sent', 'conversation', 'bubble', 'comment', 'reply'],
  states: ['idle', 'typing', 'sent'],
  revert: { sent: 1600 },
  duration: 460,
  parts: {
    bubble: { d: bubble, origin: [12, 10] },
    ...dots,
    check: { d: poly([8, 10.2], [11, 13.2], [16.5, 7.2]), draw: 0, origin: [12, 10], sent: { draw: 1 } },
  },
  transitions: {
    'idle>typing': Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: i * 0.12, span: 0.6, ease: 'outBack' }])),
    'typing>sent': {
      ...Object.fromEntries(Object.keys(dots).map((k, i) => [k, { delay: i * 0.06, span: 0.35 }])),
      check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 },
      bubble: { pop: 0.06 },
    },
    'sent>idle': { check: { span: 0.45 } },
  },
  loops: {
    typing: (t) =>
      Object.fromEntries(Object.keys(dots).map((k, i) => [k, { y: -1.6 * Math.max(0, Math.sin(t / 140 - i * 0.9)) }])),
  },
}));
