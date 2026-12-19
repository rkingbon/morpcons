/** @mc-source  Breakout Rooms: together ↔ split — the huddle of four separates into two pairs as a room draws in around each. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const head = (x, y, r) => circle(x, y, r);
const body = (x, y, w, h) => `M ${x - w} ${y} A ${w} ${h} 0 0 1 ${x + w} ${y}`;
// [x, headY, shoulderY] together → split
const P = {
  a: [[8, 5, 11], [7.5, 5.8, 11]],
  b: [[16, 5, 11], [16.5, 5.8, 11]],
  c: [[8, 14.2, 20.5], [7.5, 16.8, 22]],
  d: [[16, 14.2, 20.5], [16.5, 16.8, 22]],
};
const parts = {
  roomA: { d: rect(4, 3, 16, 9, 2.5), draw: 0, opacity: 0, split: { d: rect(2, 2, 20, 9, 2.5), draw: 1, opacity: 1 } },
  roomB: { d: rect(4, 12, 16, 9, 2.5), draw: 0, opacity: 0, split: { d: rect(2, 13, 20, 9, 2.5), draw: 1, opacity: 1 } },
};
for (const [k, [t, s]] of Object.entries(P)) {
  parts[`h${k}`] = { d: head(t[0], t[1], 2.2), split: { d: head(s[0], s[1], 1.8) } };
  parts[`b${k}`] = { d: body(t[0], t[2], 3.6, 2.6), split: { d: body(s[0], s[2], 3.2, 2.2) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'breakout-rooms',
  title: 'Breakout Rooms',
  category: 'people',
  tier: 'paid',
  tags: ['breakout rooms', 'split groups', 'workshop', 'meeting', 'rooms', 'teams'],
  states: ['together', 'split'],
  duration: 720,
  parts,
  timing: { roomA: { delay: 0.35, span: 0.65, ease: 'out' }, roomB: { delay: 0.35, span: 0.65, ease: 'out' } },
  transitions: { 'split>together': { roomA: { delay: 0, span: 0.45, ease: 'in' }, roomB: { delay: 0, span: 0.45, ease: 'in' } } },
}));
