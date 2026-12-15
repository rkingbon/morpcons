/** @mc-source  Read Aloud: idle ↔ speaking — the text lines shrink to the left as sound arcs ripple out from their edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const O = [10, 12];
const ys = [5, 9.7, 14.3, 19];
const full = [21, 21, 21, 15];
const short = [9, 7, 7, 9];

const parts = {};
const go = {}, back = {};
ys.forEach((y, i) => {
  parts[`l${i}`] = { d: line(3, y, full[i], y), speaking: { d: line(3, y, short[i], y) } };
  go[`l${i}`] = { delay: i * 0.05, span: 0.6, ease: 'inOut' };
  back[`l${i}`] = { delay: 0.3 + i * 0.05, span: 0.55, ease: 'inOut' };
});
parts.a1 = { d: arc(O[0], O[1], 4, -45, 45), origin: O, draw: 0, opacity: 0, speaking: { draw: 1, opacity: 1 } };
parts.a2 = { d: arc(O[0], O[1], 8.5, -48, 48), origin: O, draw: 0, opacity: 0, speaking: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'read-aloud',
  title: 'Read Aloud',
  category: 'ai',
  tier: 'paid',
  tags: ['read aloud', 'text to speech', 'tts', 'listen', 'voice', 'speak'],
  states: ['idle', 'speaking'],
  duration: 600,
  parts,
  loops: {
    speaking: (t) => {
      const w = (ph) => 0.35 + 0.65 * (0.5 + 0.5 * Math.cos((t / 900 - ph) * Math.PI * 2));
      return { a1: { opacity: w(0) }, a2: { opacity: w(0.25) } };
    },
  },
  transitions: {
    'idle>speaking': { ...go, a1: { delay: 0.4, span: 0.4, ease: 'out' }, a2: { delay: 0.55, span: 0.45, ease: 'out' } },
    'speaking>idle': { a2: { span: 0.35 }, a1: { delay: 0.1, span: 0.35 }, ...back },
  },
}));
