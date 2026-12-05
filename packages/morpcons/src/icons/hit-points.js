/** @mc-source  Hit Points: full → half → empty — the hearts drain one by one from the right, each with a small hurt shake. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const big = 'M 12 20 C 12 20 3 14.6 3 8.6 C 3 5.6 5.4 3.6 8 3.6 C 9.8 3.6 11.2 4.6 12 6 C 12.8 4.6 14.2 3.6 16 3.6 C 18.6 3.6 21 5.6 21 8.6 C 21 14.6 12 20 12 20 Z';
// Scale the big heart down around its center and move it to (cx, 12).
const heart = (cx) => { let i = 0; return big.replace(/-?\d*\.?\d+/g, (m) => String(Math.round((i++ % 2 === 0 ? cx + (+m - 12) * 0.44 : 12 + (+m - 11.8) * 0.44) * 1000) / 1000)); };
const hurt = { span: 0.7, ease: 'out', shake: 0.8 };

export default registerMorpCon(defineMorpCon({
  name: 'hit-points',
  title: 'Hit Points',
  category: 'games',
  tier: 'paid',
  tags: ['hearts', 'lives', 'health', 'hp', 'game'],
  states: ['full', 'half', 'empty'],
  duration: 480,
  parts: {
    left: { d: heart(6.4), origin: [6.4, 12], fill: 1, empty: { fill: 0 } },
    right: { d: heart(17.6), origin: [17.6, 12], fill: 1, half: { fill: 0 }, empty: { fill: 0 } },
  },
  transitions: {
    'full>half': { right: hurt },
    'half>empty': { left: hurt },
    'empty>full': { left: { span: 0.6, ease: 'out', pop: 0.15 }, right: { delay: 0.3, span: 0.6, ease: 'out', pop: 0.15 } },
  },
}));
