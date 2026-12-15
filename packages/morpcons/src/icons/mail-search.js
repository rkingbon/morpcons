/** @mc-source  Search Mail: idle ↔ searching — the magnifier swings up over the envelope and sways there with a pulsing lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const L = [17.5, 16.5];
const LENS = circle(L[0], L[1], 3.5);
const swing = { origin: [10, 10], searching: { x: -6, y: -4, rotate: -8 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-search',
  title: 'Search Mail',
  category: 'inbox',
  tier: 'free',
  tags: ['search mail', 'find email', 'inbox search', 'lookup', 'email', 'filter'],
  states: ['idle', 'searching'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: LENS, fill: 1, maskWidth: 2.4, ...swing },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    lens: { d: LENS, ...swing },
    handle: { d: line(20, 19, 22, 21), ...swing },
    pulse: { d: LENS, ...swing, opacity: 0, searching: { ...swing.searching, opacity: 0 } },
  },
  loops: {
    searching: (t) => {
      const p = (t % 1100) / 1100;
      const r = Math.sin(t / 260) * 6;
      return { m: { rotate: r }, lens: { rotate: r }, handle: { rotate: r }, pulse: { rotate: r, opacity: 0.6 * (1 - p), scale: 1 + p * 0.5 } };
    },
  },
  timing: {
    m: { ease: 'outBack' },
    lens: { ease: 'outBack' },
    handle: { ease: 'outBack' },
    pulse: { ease: 'outBack' },
  },
}));
