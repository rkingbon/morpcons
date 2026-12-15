/** @mc-source  Plumb Bob: swinging ↔ still — the weight swings on its string, then settles dead vertical over a target mark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const A = [12, 3.5]; // string anchor (swing pivot)
const bob = 'M 12 12.5 L 14.5 13.5 C 15 14 15 14.6 14.6 15.2 L 12 19.5 L 9.4 15.2 C 9 14.6 9 14 9.5 13.5 Z';
const hang = (d, extra = {}) => ({ d, origin: A, rotate: 0, ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'plumb-bob',
  title: 'Plumb Bob',
  category: 'workshop',
  tier: 'paid',
  tags: ['plumb', 'bob', 'vertical', 'line'],
  states: ['swinging', 'still'],
  duration: 900,
  parts: {
    anchor: { d: line(9, 3.5, 15, 3.5) },
    string: hang(line(12, 3.5, 12, 12.5)),
    bob: hang(bob),
    mark: { d: line(12, 21, 12, 21), opacity: 0, still: { d: line(10, 21, 14, 21), opacity: 1 } },
  },
  loops: {
    swinging: (t) => {
      const r = 18 * Math.sin(t / 380);
      return { string: { rotate: r }, bob: { rotate: r } };
    },
  },
  transitions: {
    'swinging>still': { string: { ease: 'spring' }, bob: { ease: 'spring' }, mark: { delay: 0.5, span: 0.5, ease: 'out' } },
    'still>swinging': { mark: { span: 0.4 } },
  },
}));
