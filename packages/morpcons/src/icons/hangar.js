/** @mc-source  Hangar: closed ↔ open — the door panels slide aside along the ribs to reveal the dark bay. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const DOORS = ['rl1', 'rr1', 'rl2', 'rr2', 'vl', 'vr'];

export default registerMorpCon(defineMorpCon({
  name: 'hangar',
  title: 'Hangar',
  category: 'architecture',
  tier: 'paid',
  tags: ['hangar', 'aircraft', 'shed', 'airport', 'storage'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    arch: { d: 'M 3 21 L 3 12 C 3 7 7 4 12 4 C 17 4 21 7 21 12 L 21 21' },
    ground: { d: line(2, 21, 22, 21) },
    bay: { d: rect(9.5, 11, 5, 10, 0), opacity: 0, fill: 1, open: { opacity: 1 } },
    rl1: { d: line(5.5, 12, 12, 12), open: { d: line(5.5, 12, 7, 12) } },
    rr1: { d: line(12, 12, 18.5, 12), open: { d: line(17, 12, 18.5, 12) } },
    rl2: { d: line(5.5, 16.5, 12, 16.5), open: { d: line(5.5, 16.5, 7, 16.5) } },
    rr2: { d: line(12, 16.5, 18.5, 16.5), open: { d: line(17, 16.5, 18.5, 16.5) } },
    vl: { d: line(12, 9, 12, 21), open: { d: line(7, 9, 7, 21) } },
    vr: { d: line(12, 9, 12, 21), open: { d: line(17, 9, 17, 21) } },
  },
  transitions: {
    'closed>open': {
      ...Object.fromEntries(DOORS.map((k) => [k, { span: 0.65, ease: 'inOut' }])),
      bay: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'open>closed': {
      bay: { span: 0.4 },
      ...Object.fromEntries(DOORS.map((k) => [k, { delay: 0.2, span: 0.8, ease: 'inOut' }])),
    },
  },
}));
