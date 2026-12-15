/** @mc-source  Loyalty Card: empty ↔ full — stamp circles pop in and fill one after another across the card. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const slots = [[6.5, 9.5], [12, 9.5], [17.5, 9.5], [6.5, 15], [12, 15], [17.5, 15]];
const parts = { card: { d: rect(2, 4.5, 20, 15, 2.5) } };
slots.forEach(([x, y], i) => {
  parts[`s${i}`] = { d: circle(x, y, 1.25), origin: [x, y], fill: 1, scale: 0.35, full: { scale: 1 } };
});
const stagger = (rev) => Object.fromEntries(slots.map((_, i) => [`s${i}`, { delay: (rev ? slots.length - 1 - i : i) * 0.1, span: 0.5, ease: rev ? 'in' : 'outBack', pop: rev ? 0 : 0.25 }]));

export default registerMorpCon(defineMorpCon({
  name: 'stamp-card',
  title: 'Loyalty Card',
  category: 'retail',
  tier: 'paid',
  tags: ['loyalty', 'stamp card', 'rewards', 'punch card', 'points'],
  states: ['empty', 'full'],
  duration: 760,
  parts,
  transitions: { 'empty>full': stagger(false), 'full>empty': stagger(true) },
}));
