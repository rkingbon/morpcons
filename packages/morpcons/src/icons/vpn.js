/** @mc-source  VPN: off ↔ on — the two shield halves close together and the keyhole fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const left = 'M 12 2.5 L 4.5 5.5 L 4.5 12 C 4.5 16.8 8.2 19.9 12 21.5';
const right = 'M 12 2.5 L 19.5 5.5 L 19.5 12 C 19.5 16.8 15.8 19.9 12 21.5';

export default registerMorpCon(defineMorpCon({
  name: 'vpn',
  title: 'VPN',
  category: 'networks',
  tier: 'free',
  tags: ['vpn', 'private', 'tunnel', 'secure', 'network', 'proxy'],
  states: ['off', 'on'],
  duration: 500,
  parts: {
    left: { d: left, origin: [12, 21.5], x: -1.5, rotate: -4, on: { x: 0, rotate: 0 } },
    right: { d: right, origin: [12, 21.5], x: 1.5, rotate: 4, on: { x: 0, rotate: 0 } },
    hole: { d: circle(12, 10, 2), origin: [12, 10], on: { fill: 1 } },
    slot: { d: line(12, 12, 12, 15.5), origin: [12, 12] },
  },
  transitions: {
    'off>on': {
      left: { span: 0.6, ease: 'inOut' },
      right: { span: 0.6, ease: 'inOut' },
      hole: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.3 },
    },
    'on>off': { hole: { span: 0.4 }, left: { delay: 0.25, span: 0.75, ease: 'out' }, right: { delay: 0.25, span: 0.75, ease: 'out' } },
  },
}));
