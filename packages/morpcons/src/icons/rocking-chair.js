/** @mc-source  Rocking Chair: still → rocking — the chair tips back on its curved runners and keeps rocking to and fro. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const pivot = [12, 21];
const parts = ['frame', 'arm', 'legA', 'legB', 'runner'];

export default registerMorpCon(defineMorpCon({
  name: 'rocking-chair',
  title: 'Rocking Chair',
  category: 'household',
  tier: 'paid',
  tags: ['chair', 'rocking', 'armchair', 'relax', 'furniture'],
  states: ['still', 'rocking'],
  duration: 600,
  parts: {
    frame: { d: poly([6, 3], [7.5, 13.5], [17, 13.5]), origin: pivot, rocking: { rotate: -8 } },
    arm: { d: poly([7, 9], [16, 9], [16, 13.5]), origin: pivot, rocking: { rotate: -8 } },
    legA: { d: line(8, 13.5, 7.5, 18.5), origin: pivot, rocking: { rotate: -8 } },
    legB: { d: line(16.5, 13.5, 17, 18.5), origin: pivot, rocking: { rotate: -8 } },
    runner: { d: 'M 3 17 C 6.5 20.2 17.5 20.2 21 17', origin: pivot, rocking: { rotate: -8 } },
  },
  loops: {
    rocking: (t) => Object.fromEntries(parts.map((k) => [k, { rotate: 8 * (1 - Math.cos(t / 300)) }])),
  },
  transitions: {
    'still>rocking': Object.fromEntries(parts.map((k) => [k, { span: 0.8, ease: 'outBack' }])),
    'rocking>still': Object.fromEntries(parts.map((k) => [k, { span: 0.8, ease: 'outBack' }])),
  },
}));
