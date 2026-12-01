/** @mc-source  Bee: idle ↔ buzzing — the bee lifts forward, its wings blur in a fast flutter and a dashed trail draws in behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line } from '../shapes.js';

const CX = 12, CY = 14.6, RX = 5.6, RY = 4;
// Body facing right with a pointed stinger on the left.
const body = blob(ellipsePts(CX, CY, RX, RY, 10, 180).map((p, i) => (i === 0 ? [CX - RX - 1.4, CY, 0] : p)));
const stripe = (x) => {
  const h = RY * Math.sqrt(1 - ((x - CX) / RX) ** 2) - 0.2;
  return line(x, CY - h, x, CY + h);
};
const oval = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, 0, rx, ry, 8).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]));
};
const wings = `${oval(10, 7.6, 1.9, 2.6, -24)} ${oval(14, 7.6, 1.9, 2.6, 24)}`;
const MOVE = { x: 2, y: -1.5 };
const trail = [line(2.4, 18.4, 3.4, 16.8), line(4.2, 15, 4.8, 13.4), line(4.4, 11.4, 3.6, 9.8)];

export default registerMorpCon(defineMorpCon({
  name: 'bee',
  title: 'Bee',
  category: 'creatures',
  tier: 'free',
  tags: ['bee', 'insect', 'honey', 'buzz', 'pollinator'],
  states: ['idle', 'buzzing'],
  duration: 520,
  parts: {
    wings: { d: wings, origin: [12, 10.4], buzzing: MOVE },
    body: { d: body, buzzing: MOVE },
    stripes: { d: `${stripe(10.6)} ${stripe(13.6)}`, buzzing: MOVE },
    eye: { d: circle(16, 13.6, 0.9), fill: 1, buzzing: MOVE },
    ...Object.fromEntries(trail.map((d, i) => [`t${i}`, { d, draw: 0, buzzing: { draw: 1 } }])),
  },
  transitions: {
    'idle>buzzing': {
      wings: { span: 0.6, ease: 'outBack', wiggle: 10 },
      body: { span: 0.6, ease: 'outBack' },
      stripes: { span: 0.6, ease: 'outBack' },
      eye: { span: 0.6, ease: 'outBack' },
      t2: { delay: 0.3, span: 0.3 },
      t1: { delay: 0.45, span: 0.3 },
      t0: { delay: 0.6, span: 0.3 },
    },
    'buzzing>idle': {
      t0: { span: 0.3 }, t1: { delay: 0.1, span: 0.3 }, t2: { delay: 0.2, span: 0.3 },
      wings: { delay: 0.3, span: 0.7 }, body: { delay: 0.3, span: 0.7 }, stripes: { delay: 0.3, span: 0.7 }, eye: { delay: 0.3, span: 0.7 },
    },
  },
  loops: {
    buzzing: (t) => {
      const bob = Math.sin(t / 240) * 0.5;
      return { wings: { y: bob, rotate: Math.sin(t / 35) * 7 }, body: { y: bob }, stripes: { y: bob }, eye: { y: bob } };
    },
  },
}));
