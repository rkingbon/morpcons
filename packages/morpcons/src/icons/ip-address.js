/** @mc-source  IP Address: idle ↔ assigned — the four dot-separated placeholders in the tag fill in one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const xs = [6.5, 10, 13.5, 17];
const DIM = 0.25;
const slots = {};
xs.forEach((x, i) => {
  slots[`o${i}`] = { d: circle(x, 12, 0.6), fill: 1, origin: [x, 12], opacity: DIM, assigned: { opacity: 1 } };
});
const keys = Object.keys(slots);

export default registerMorpCon(defineMorpCon({
  name: 'ip-address',
  title: 'IP Address',
  category: 'networks',
  tier: 'paid',
  tags: ['ip', 'address', 'ipv4', 'ipv6', 'host', 'network'],
  states: ['idle', 'assigned'],
  duration: 600,
  parts: {
    tag: { d: rect(2, 7, 20, 10, 3.5) },
    ...slots,
  },
  transitions: {
    'idle>assigned': Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.18, span: 0.4, ease: 'out', pop: 0.6 }])),
    'assigned>idle': Object.fromEntries(keys.map((k, i) => [k, { delay: (keys.length - 1 - i) * 0.1, span: 0.5 }])),
  },
}));
