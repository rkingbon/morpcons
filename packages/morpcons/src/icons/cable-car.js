/** @mc-source  Cable Car: idle ↔ moving — the cabin slides down the sloped cable from one pylon toward the other and sways on its hanger. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const H = [8.5, 6.6]; // hanger grip on the cable
const DX = 6, DY = 1.5;
const cab = { origin: H, moving: { x: DX, y: DY } };
const CAB = ['hanger', 'cabin', 'win'];

export default registerMorpCon(defineMorpCon({
  name: 'cable-car',
  title: 'Cable Car',
  category: 'vehicles',
  tier: 'paid',
  tags: ['cable', 'car', 'gondola', 'ropeway', 'lift'],
  states: ['idle', 'moving'],
  duration: 700,
  parts: {
    cable: { d: line(2.5, 5.1, 21.5, 9.85) },
    hanger: { d: line(8.5, 6.6, 8.5, 10), ...cab },
    cabin: { d: rect(4.5, 10, 8, 8, 2), ...cab },
    win: { d: line(4.5, 13.5, 12.5, 13.5), ...cab },
  },
  loops: {
    moving: (t) => {
      const r = { rotate: 3 * Math.sin(t / 380) };
      return Object.fromEntries(CAB.map((k) => [k, r]));
    },
  },
  transitions: {
    'idle>moving': Object.fromEntries(CAB.map((k) => [k, { ease: 'inOut', wiggle: 4 }])),
    'moving>idle': Object.fromEntries(CAB.map((k) => [k, { ease: 'inOut', wiggle: 4 }])),
  },
}));
