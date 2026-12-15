/** @mc-source  Yarn: ball ↔ unraveling — the ball rolls back a little as its loose end pulls out into a long wavy thread. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const O = [11, 11];
const RB = 7.5;
const open = (pts) => blob(pts, { closed: false });
// A wrap is the part of a big circle (centre P, radius rr) that lies inside the ball, inset a little from its edge.
function wrap(P, rr) {
  const inside = [];
  for (let a = 0; a < 360; a += 0.5) {
    const x = P[0] + rr * Math.cos((a * Math.PI) / 180);
    const y = P[1] + rr * Math.sin((a * Math.PI) / 180);
    if (Math.hypot(x - O[0], y - O[1]) < RB - 0.6) inside.push(a);
  }
  const a0 = inside[0];
  const a1 = inside[inside.length - 1];
  return open([0, 1 / 3, 2 / 3, 1].map((k) => {
    const a = ((a0 + (a1 - a0) * k) * Math.PI) / 180;
    return [Math.round((P[0] + rr * Math.cos(a)) * 1000) / 1000, Math.round((P[1] + rr * Math.sin(a)) * 1000) / 1000];
  }));
}

export default registerMorpCon(defineMorpCon({
  name: 'yarn',
  title: 'Yarn',
  category: 'creative',
  tier: 'paid',
  tags: ['yarn', 'knitting', 'wool', 'craft'],
  states: ['ball', 'unraveling'],
  duration: 640,
  parts: {
    ball: { d: circle(11, 11, RB), origin: O },
    wrapA: { d: wrap([1, 21], 10), origin: O, unraveling: { rotate: -30 } },
    wrapB: { d: wrap([1, 21], 14.5), origin: O, unraveling: { rotate: -30 } },
    tail: {
      d: open([[13.6, 18], [15.2, 20], [17, 20.5], [18.5, 20]]),
      unraveling: { d: open([[13.6, 18], [16, 21], [19, 19], [21.5, 20.5]]) },
    },
  },
  loops: {
    unraveling: (t) => {
      const r = Math.sin(t / 320) * 4;
      return { wrapA: { rotate: r }, wrapB: { rotate: r } };
    },
  },
  timing: {
    wrapA: { ease: 'inOut' },
    wrapB: { ease: 'inOut' },
    tail: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
}));
