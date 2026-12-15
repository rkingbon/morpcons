/** @mc-source  Clamp: open ↔ clamped — the T-handle turns and drives the screw up until its pad closes on the top jaw. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const frame = 'M 17 3.5 L 8 3.5 C 5.5 3.5 4 5 4 7.5 L 4 11 C 4 13.5 5.5 15 8 15 L 17 15';
const X = 14.5;
const OPEN = 9.5; // pad height when open
const SHUT = 6;
const LEN = 11.5; // pad to handle
const screw = (y) => line(X, y, X, y + LEN);
const bar = (y, w = 2.5) => line(X - w, y, X + w, y);

export default registerMorpCon(defineMorpCon({
  name: 'clamp',
  title: 'Clamp',
  category: 'workshop',
  tier: 'paid',
  tags: ['clamp', 'vise', 'grip', 'hold'],
  states: ['open', 'clamped'],
  duration: 560,
  parts: {
    frame: { d: frame },
    screw: { d: screw(OPEN), clamped: { d: screw(SHUT) } },
    pad: { d: bar(OPEN), clamped: { d: bar(SHUT) } },
    handle: { d: bar(OPEN + LEN, 3), origin: [X, OPEN + LEN], clamped: { d: bar(SHUT + LEN, 3) } },
  },
  transitions: {
    'open>clamped': { screw: { ease: 'out' }, pad: { ease: 'out' }, handle: { ease: 'out' } },
  },
}));
