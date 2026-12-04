/** @mc-source  Courthouse: idle ↔ session — the gavel drops from its raised position and raps the block beside the columned facade. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const GAVEL = ['head', 'handle'];
const raised = { y: -3.5 };

export default registerMorpCon(defineMorpCon({
  name: 'courthouse',
  title: 'Courthouse',
  category: 'architecture',
  tier: 'paid',
  tags: ['courthouse', 'court', 'law', 'justice', 'legal'],
  states: ['idle', 'session'],
  duration: 560,
  parts: {
    roof: { d: polygon([2.5, 9.5], [8.25, 4.5], [14, 9.5]) },
    c1: { d: line(4.5, 12.5, 4.5, 18) },
    c2: { d: line(8.25, 12.5, 8.25, 18) },
    c3: { d: line(12, 12.5, 12, 18) },
    base: { d: line(2.5, 21, 22, 21) },
    head: { d: rect(16.6, 7.5, 4.8, 3.2, 1), ...raised, session: { y: 0 } },
    handle: { d: line(19, 10.7, 19, 17.5), ...raised, session: { y: 0 } },
  },
  transitions: {
    'idle>session': {
      ...Object.fromEntries(GAVEL.map((k) => [k, { span: 0.55, ease: 'in' }])),
    },
    'session>idle': {
      ...Object.fromEntries(GAVEL.map((k) => [k, { span: 0.7, ease: 'outBack' }])),
    },
  },
}));
