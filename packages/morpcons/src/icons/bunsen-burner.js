/** @mc-source  Bunsen Burner: off ↔ on — a pointed flame pops up from the barrel and flickers. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const flame = 'M 12 2 C 13.6 4 15 5.6 15 7.3 A 3 3 0 0 1 9 7.3 C 9 5.6 10.4 4 12 2 Z';

export default registerMorpCon(defineMorpCon({
  name: 'bunsen-burner',
  title: 'Bunsen Burner',
  category: 'lab',
  tier: 'paid',
  tags: ['bunsen', 'burner', 'flame', 'heat', 'lab'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    flame: { d: flame, origin: [12, 10.3], scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } },
    barrel: { d: rect(10, 12.5, 4, 6.5, 0.8) },
    inlet: { d: line(14, 16.5, 17.5, 16.5) },
    base: { d: polygon([7.5, 21.5], [8.5, 19], [15.5, 19], [16.5, 21.5]) },
  },
  loops: {
    on: (t) => ({ flame: { scale: 1 + 0.06 * Math.sin(t / 95) + 0.03 * Math.sin(t / 37), rotate: 3 * Math.sin(t / 150) } }),
  },
  transitions: {
    'off>on': { flame: { span: 0.75, ease: 'outBack' }, barrel: { pop: 0.06, span: 0.4 } },
    'on>off': { flame: { span: 0.5, ease: 'in' } },
  },
}));
