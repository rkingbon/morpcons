/** @mc-source  Hydrogen: empty ↔ full — the capsule tank fills from bottom to top and its H2 label lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const level = (y) => polygon([6.5, y], [17.5, y], [17.5, 14.5], [6.5, 14.5]);
const H2 = 'M 8 9.5 L 8 13.5 M 11 9.5 L 11 13.5 M 8 11.5 L 11 11.5 M 13.2 10.3 C 13.4 9.1 16 9 16 10.6 C 16 11.7 13.2 12.8 13.2 13.5 L 16.2 13.5';

export default registerMorpCon(defineMorpCon({
  name: 'hydrogen-tank',
  title: 'Hydrogen',
  category: 'ecology',
  tier: 'paid',
  tags: ['hydrogen', 'h2', 'fuel', 'tank', 'clean'],
  states: ['empty', 'full'],
  duration: 800,
  parts: {
    tank: { d: rect(2.5, 6, 19, 11, 5.5) },
    gas: { d: level(14.5), fill: 1, opacity: 0, full: { d: level(8.5), opacity: 0.25 } },
    label: { d: H2, opacity: 0.35, full: { opacity: 1 } },
    legs: { d: line(7, 17, 6, 20.5) + ' ' + line(17, 17, 18, 20.5) },
  },
  transitions: {
    'empty>full': { gas: { span: 0.8, ease: 'inOut' }, label: { delay: 0.6, span: 0.4, ease: 'out', pop: 0.1 } },
    'full>empty': { label: { span: 0.3 }, gas: { delay: 0.1, span: 0.8, ease: 'inOut' } },
  },
}));
