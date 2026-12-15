/** @mc-source  Item Tracker: idle ↔ ringing — the round tag on its key ring jiggles, its centre lights and two waves ripple out, pulsing while it rings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const C = [12.5, 14];
const shake = (t) => 5 * Math.sin(t / 45) * Math.max(0, Math.sin(t / 500));

export default registerMorpCon(defineMorpCon({
  name: 'item-tracker',
  title: 'Item Tracker',
  category: 'hardware',
  tier: 'paid',
  tags: ['tracker', 'airtag', 'find item', 'tag', 'lost', 'locate'],
  states: ['idle', 'ringing'],
  duration: 560,
  parts: {
    ring: { d: circle(6, 7.5, 2.75), origin: C },
    tag: { d: circle(C[0], C[1], 6.5), origin: C },
    core: { d: circle(C[0], C[1], 2.25), origin: C, ringing: { fill: 1 } },
    near: { d: arc(C[0], C[1], 9, -70, -20), origin: C, draw: 0, opacity: 0, scale: 0.9, ringing: { draw: 1, opacity: 1, scale: 1 } },
    far: { d: arc(C[0], C[1], 11.5, -62, -28), origin: C, draw: 0, opacity: 0, scale: 0.9, ringing: { draw: 1, opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>ringing': {
      tag: { span: 0.7, wiggle: 1 },
      ring: { span: 0.7, wiggle: 1 },
      core: { span: 0.7, wiggle: 1 },
      near: { delay: 0.25, span: 0.5, ease: 'out' },
      far: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'ringing>idle': { far: { span: 0.4 }, near: { span: 0.45 }, core: { delay: 0.3, span: 0.5 } },
  },
  loops: {
    ringing: (t) => ({
      near: { opacity: 0.55 + 0.45 * Math.cos(t / 200) },
      far: { opacity: 0.55 + 0.45 * Math.cos(t / 200 - 1.2) },
      tag: { rotate: shake(t) },
      ring: { rotate: shake(t) },
      core: { rotate: shake(t) },
    }),
  },
}));
