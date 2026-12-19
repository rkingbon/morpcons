/** @mc-source  Find User: idle ↔ searching — a magnifier swings in a circle over the person's corner, then settles with a pulse. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const L = [17, 15.5];
const LENS = circle(L[0], L[1], 3.2);
const orbit = (t) => {
  const a = (t / 1100) * Math.PI * 2;
  const o = { x: Math.cos(a) * 1.2 - 1.2, y: Math.sin(a) * 1.2 };
  return { m: o, lens: o, handle: o };
};

export default registerMorpCon(defineMorpCon({
  name: 'user-find',
  title: 'Find User',
  category: 'people',
  tier: 'paid',
  tags: ['find user', 'search people', 'lookup', 'directory', 'member search', 'people search'],
  states: ['idle', 'searching'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: LENS, fill: 1, maskWidth: 2.6, origin: L, searching: { scale: 1.12 } },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    lens: { d: LENS, origin: L, searching: { scale: 1.12 } },
    handle: { d: line(19.4, 17.9, 21.5, 20), origin: L, searching: { scale: 1.12 } },
  },
  timing: {
    m: { ease: 'outBack', pop: 0.15 },
    lens: { ease: 'outBack', pop: 0.15 },
    handle: { ease: 'outBack', pop: 0.15 },
  },
  loops: { searching: orbit },
}));
