/** @mc-source  Claw Machine: idle ↔ grabbing — the claw lowers on its cable and its prongs close around the prize ball. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const drop = 3.5;
const armL = (y, open) => poly([12, y], [open ? 9 : 9.4, y + 1.6], [open ? 9.4 : 10.4, y + 4]);
const armR = (y, open) => poly([12, y], [open ? 15 : 14.6, y + 1.6], [open ? 14.6 : 13.6, y + 4]);
const descend = { span: 0.65, ease: 'inOut' };

export default registerMorpCon(defineMorpCon({
  name: 'claw-machine',
  title: 'Claw Machine',
  category: 'games',
  tier: 'paid',
  tags: ['claw', 'machine', 'prize', 'grab', 'arcade'],
  states: ['idle', 'grabbing'],
  duration: 680,
  parts: {
    cabinet: { d: rect(3.5, 2.5, 17, 19, 2) },
    panel: { d: line(3.5, 17.5, 20.5, 17.5) },
    slot: { d: line(10.5, 19.6, 13.5, 19.6) },
    cable: { d: line(12, 2.5, 12, 5.5), grabbing: { d: line(12, 2.5, 12, 5.5 + drop) } },
    armL: { d: armL(5.5, true), grabbing: { d: armL(5.5 + drop, false) } },
    armR: { d: armR(5.5, true), grabbing: { d: armR(5.5 + drop, false) } },
    prize: { d: circle(12, 14.4, 1.7), fill: 1 },
  },
  transitions: {
    'idle>grabbing': { cable: descend, armL: { ...descend, span: 0.9 }, armR: { ...descend, span: 0.9 }, prize: { delay: 0.85, span: 0.15, pop: 0.15 } },
    'grabbing>idle': { cable: { span: 0.7 }, armL: { span: 0.8 }, armR: { span: 0.8 } },
  },
}));
