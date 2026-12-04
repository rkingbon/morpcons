/** @mc-source  Elevator: closed ↔ open — the two doors slide apart while the up arrow above them lights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'elevator',
  title: 'Elevator',
  category: 'architecture',
  tier: 'free',
  tags: ['elevator', 'lift', 'floors', 'building', 'doors'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    frame: { d: rect(3.5, 2, 17, 19.5, 2.5) },
    opening: { d: 'M 6.5 21.5 L 6.5 9.5 L 17.5 9.5 L 17.5 21.5' },
    arrow: { d: polygon([10.25, 7], [12, 4.75], [13.75, 7]), origin: [12, 6], open: { fill: 1 } },
    doorL: { d: line(12, 9.5, 12, 21.5), open: { d: line(8.5, 9.5, 8.5, 21.5) } },
    doorR: { d: line(12, 9.5, 12, 21.5), open: { d: line(15.5, 9.5, 15.5, 21.5) } },
  },
  transitions: {
    'closed>open': {
      arrow: { span: 0.4, ease: 'out', pop: 0.25 },
      doorL: { delay: 0.25, span: 0.75, ease: 'inOut' },
      doorR: { delay: 0.25, span: 0.75, ease: 'inOut' },
    },
    'open>closed': {
      doorL: { span: 0.7, ease: 'inOut' },
      doorR: { span: 0.7, ease: 'inOut' },
      arrow: { delay: 0.55, span: 0.45 },
    },
  },
}));
