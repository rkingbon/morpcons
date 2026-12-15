/** @mc-source  Bug: idle ↔ crawling — the six legs step in two alternating tripods and the antennae twitch. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Legs: [attach x, attach y, tip x, tip y]; set A (left 0, right 1, left 2) steps against set B.
const legs = {
  l0: [7, 12, 3.5, 10], l1: [7, 15.5, 3, 15.5], l2: [7, 19, 3.5, 21],
  r0: [17, 12, 20.5, 10], r1: [17, 15.5, 21, 15.5], r2: [17, 19, 20.5, 21],
};
const setA = ['l0', 'r1', 'l2'];
// Positive rotation swings a left leg forward; a right leg needs the opposite sign.
const fwd = (k) => (k[0] === 'l' ? 1 : -1);

const legParts = Object.fromEntries(Object.entries(legs).map(([k, [x, y, tx, ty]]) => [k, {
  d: line(x, y, tx, ty), origin: [x, y],
  crawling: { rotate: (setA.includes(k) ? 12 : -12) * fwd(k) },
}]));

export default registerMorpCon(defineMorpCon({
  name: 'bug',
  title: 'Bug',
  category: 'developer',
  tier: 'free',
  tags: ['bug', 'issue', 'defect', 'debug', 'error', 'beetle'],
  states: ['idle', 'crawling'],
  duration: 480,
  parts: {
    body: { d: rect(7, 9.5, 10, 12, 4.5) },
    seam: { d: line(12, 13, 12, 21.5) },
    head: { d: 'M 9.5 9.5 L 9.5 8.5 A 2.5 2.5 0 0 1 14.5 8.5 L 14.5 9.5' },
    antL: { d: line(10.3, 6.4, 8.5, 3.5), origin: [10.3, 6.4] },
    antR: { d: line(13.7, 6.4, 15.5, 3.5), origin: [13.7, 6.4] },
    ...legParts,
  },
  loops: {
    crawling: (t) => {
      const swing = 12 * (1 - Math.cos((t / 520) * Math.PI * 2));
      const out = {
        antL: { rotate: 8 * Math.sin((t / 340) * Math.PI * 2) },
        antR: { rotate: -8 * Math.sin((t / 340) * Math.PI * 2 + 1) },
      };
      // each tripod swings from its forward pose to the other's and back
      for (const k of Object.keys(legs)) out[k] = { rotate: (setA.includes(k) ? -swing : swing) * fwd(k) };
      return out;
    },
  },
  transitions: {
    'idle>crawling': { antL: { wiggle: 10 }, antR: { wiggle: -10 } },
  },
}));
