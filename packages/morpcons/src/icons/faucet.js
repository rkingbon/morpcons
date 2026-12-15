/** @mc-source  Faucet: off ↔ on — the handle turns and a stream of water pours down from the spout. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'faucet',
  title: 'Faucet',
  category: 'household',
  tier: 'free',
  tags: ['faucet', 'tap', 'sink', 'water', 'kitchen'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    wall: { d: line(3, 6.5, 3, 12.5) },
    spout: { d: 'M 3 9.5 L 14 9.5 C 16.8 9.5 18 11 18 13.5' },
    stem: { d: line(9, 9.5, 9, 6) },
    handle: { d: line(6, 5, 12, 5), origin: [9, 5], on: { rotate: -25 } },
    stream: { d: line(18, 16, 18, 16), opacity: 0, on: { d: line(18, 16, 18, 21), opacity: 1 } },
    drop: { d: circle(18, 16.5, 0.9), fill: 1, opacity: 0, on: { opacity: 0 } },
  },
  loops: {
    on: (t) => ({ stream: { opacity: 0.75 + 0.25 * Math.cos(t / 120) } }),
  },
  transitions: {
    'off>on': { handle: { span: 0.4, ease: 'outBack' }, stream: { delay: 0.3, span: 0.6, ease: 'in' } },
    'on>off': { handle: { span: 0.4 }, stream: { delay: 0.2, span: 0.4 }, drop: { delay: 0.35, span: 0.65, flash: 1 } },
  },
}));
