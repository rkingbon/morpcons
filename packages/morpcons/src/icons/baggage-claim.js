/** @mc-source  Baggage Claim: waiting ↔ arrived — while the belt runs empty, a suitcase rides in along it, comes to a stop and settles with a small rock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const bag = { origin: [15, 14.5], x: -6, opacity: 0.3, arrived: { x: 0, opacity: 1 } };
const roller = (x) => ({ d: circle(x, 18.75, 0.35), fill: 1 });

export default registerMorpCon(defineMorpCon({
  name: 'baggage-claim',
  title: 'Baggage Claim',
  category: 'trips',
  tier: 'paid',
  tags: ['baggage', 'claim', 'carousel', 'arrival', 'bags'],
  states: ['waiting', 'arrived'],
  duration: 650,
  parts: {
    belt: { d: rect(2.5, 16.5, 19, 4.5, 2.25) },
    r1: roller(6), r2: roller(10.5), r3: roller(15),
    bag: { d: rect(10, 8, 9, 6.5, 1.5), ...bag },
    handle: { d: poly([12.5, 8], [12.5, 5.5], [16.5, 5.5], [16.5, 8]), ...bag },
  },
  // While waiting the belt keeps running: its studs travel right, fading in and out at the ends.
  loops: {
    waiting: (t) => {
      const p = (t / 900) % 1;
      const s = p * 4.5;
      return { r1: { x: s, opacity: p }, r2: { x: s }, r3: { x: s, opacity: 1 - p } };
    },
  },
  transitions: {
    'waiting>arrived': { bag: { span: 0.85, ease: 'out', wiggle: 6 }, handle: { span: 0.85, ease: 'out', wiggle: 6 } },
    'arrived>waiting': { bag: { span: 0.7, ease: 'in' }, handle: { span: 0.7, ease: 'in' } },
  },
}));
