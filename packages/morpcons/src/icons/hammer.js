/** @mc-source  Hammer: idle ↔ striking — the hammer swings down from the wrist and three impact lines burst off its face. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Drawn upright with the grip end at G, then tilted with `rotate` around G.
const G = [6.5, 20];
const [gx, gy] = G;
const ht = gy - 15.5; // head top
const hb = gy - 11; // head bottom
const handle = rect(gx - 1.5, hb, 3, gy - hb, 1.5);
const head = rect(gx - 4, ht, 9, hb - ht, 1); // flat striking face on the right (+x)
const claw = `M ${gx - 4} ${ht + 1} C ${gx - 6} ${ht + 1} ${gx - 7} ${ht + 2.5} ${gx - 7} ${hb + 0.5}`;

const IDLE = 30;
const HIT = 50;
const SHIFT = [-3, -0.5]; // the arm follows through a little
const rot = ([x, y], deg) => {
  const a = (deg * Math.PI) / 180;
  const dx = x - gx, dy = y - gy;
  return [gx + dx * Math.cos(a) - dy * Math.sin(a) + SHIFT[0], gy + dx * Math.sin(a) + dy * Math.cos(a) + SHIFT[1]];
};
// impact lines fan out from the face in the striking pose
const face = rot([gx + 5, (ht + hb) / 2], HIT);
const burst = (deg, r0, r1) => {
  const a = ((HIT + deg) * Math.PI) / 180;
  const c = Math.cos(a), s = Math.sin(a);
  const at = (r) => [face[0] + c * r, face[1] + s * r];
  return {
    d: line(...at(r0 - 0.5), ...at(r0)),
    opacity: 0,
    striking: { d: line(...at(r0), ...at(r1)), opacity: 1 },
  };
};
const swing = (d, extra = {}) => ({ d, origin: G, rotate: IDLE, ...extra, striking: { rotate: HIT, x: SHIFT[0], y: SHIFT[1] } });

export default registerMorpCon(defineMorpCon({
  name: 'hammer',
  title: 'Hammer',
  category: 'workshop',
  tier: 'free',
  tags: ['hammer', 'nail', 'build', 'tool'],
  states: ['idle', 'striking'],
  duration: 480,
  parts: {
    handle: swing(handle),
    head: swing(head),
    claw: swing(claw),
    b0: burst(-50, 2.6, 4.2),
    b1: burst(0, 2.4, 4.2),
    b2: burst(50, 2.6, 4.2),
  },
  transitions: {
    'idle>striking': {
      handle: { span: 0.45, ease: 'in' },
      head: { span: 0.45, ease: 'in' },
      claw: { span: 0.45, ease: 'in' },
      b0: { delay: 0.42, span: 0.5, ease: 'out' },
      b1: { delay: 0.42, span: 0.5, ease: 'out' },
      b2: { delay: 0.42, span: 0.5, ease: 'out' },
    },
    'striking>idle': {
      b0: { span: 0.3 },
      b1: { span: 0.3 },
      b2: { span: 0.3 },
      handle: { delay: 0.1, span: 0.9, ease: 'outBack' },
      head: { delay: 0.1, span: 0.9, ease: 'outBack' },
      claw: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
  },
}));
