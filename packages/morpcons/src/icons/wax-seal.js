/** @mc-source  Wax Seal: sealed ↔ broken — the round wax seal on the flap cracks in two and the halves tip apart as the flap lifts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const S = [12, 13];
const half = (d, rot, dx) => ({ d, origin: [12, 16], fill: 1, broken: { rotate: rot, x: dx, y: -1.5 } });

export default registerMorpCon(defineMorpCon({
  name: 'wax-seal',
  title: 'Wax Seal',
  category: 'inbox',
  tier: 'paid',
  tags: ['wax seal', 'sealed', 'letter', 'official', 'invitation', 'envelope'],
  states: ['sealed', 'broken'],
  duration: 600,
  parts: {
    body: { d: rect(2, 5, 20, 15, 2) },
    flap: { d: poly([2, 8], [12, S[1]], [22, 8]), broken: { d: poly([2, 8], [12, 10.5], [22, 8]) } },
    left: half(`M 12 10 A 3 3 0 0 0 12 16 L 12.9 14.6 L 11.3 13.2 L 12.6 11.6 Z`, -18, -1.2),
    right: half(`M 12 10 A 3 3 0 0 1 12 16 L 12.9 14.6 L 11.3 13.2 L 12.6 11.6 Z`, 18, 1.2),
  },
  timing: {
    left: { span: 0.6, ease: 'outBack' },
    right: { span: 0.6, ease: 'outBack' },
    flap: { delay: 0.3, span: 0.7, ease: 'inOut' },
  },
}));
