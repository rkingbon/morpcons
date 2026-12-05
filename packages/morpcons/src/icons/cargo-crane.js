/** @mc-source  Cargo Crane: idle ↔ lifting — the cable reels in, hoisting the ribbed container off the ground, where it sways gently. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const hoist = (down, up) => ({ d: down, origin: [12, 4], lifting: { d: up } });
const sway = (t) => ({ rotate: 2 * Math.sin(t / 420) });

export default registerMorpCon(defineMorpCon({
  name: 'cargo-crane',
  title: 'Cargo Crane',
  category: 'shipping',
  tier: 'paid',
  tags: ['crane', 'port crane', 'gantry', 'container', 'harbor'],
  states: ['idle', 'lifting'],
  duration: 640,
  parts: {
    gantry: { d: 'M 3.5 21 L 3.5 4 L 20.5 4 L 20.5 21' },
    cable: hoist(line(12, 4, 12, 13), line(12, 4, 12, 7)),
    bar: hoist(line(9, 13, 15, 13), line(9, 7, 15, 7)),
    box: hoist(rect(7, 15, 10, 6, 0.8), rect(7, 9, 10, 6, 0.8)),
    rib1: hoist(line(10.5, 17, 10.5, 19), line(10.5, 11, 10.5, 13)),
    rib2: hoist(line(13.5, 17, 13.5, 19), line(13.5, 11, 13.5, 13)),
  },
  loops: {
    lifting: (t) => ({ cable: sway(t), bar: sway(t), box: sway(t), rib1: sway(t), rib2: sway(t) }),
  },
  timing: {
    cable: { ease: 'inOut' }, bar: { ease: 'inOut' },
    box: { delay: 0.1, span: 0.9, ease: 'inOut' }, rib1: { delay: 0.1, span: 0.9, ease: 'inOut' }, rib2: { delay: 0.1, span: 0.9, ease: 'inOut' },
  },
}));
