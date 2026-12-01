/** @mc-source  Cave: dark ↔ lit — the black opening clears to a soft glow and a torch flame flickers up inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Rock mound and an arched opening standing on the ground line.
const rock = blob([[2.5, 20, 0], [3.4, 13.6], [5.8, 9.6, 0.3], [9.4, 7.6, 0.4], [12.6, 3.8, 0.2], [17, 6, 0.5], [19.8, 10.6, 0.4], [21.5, 20, 0]], { closed: false });
const mouth = 'M 7.5 20 L 7.5 15 A 4.5 4.5 0 0 1 16.5 15 L 16.5 20 Z';
const flame = (s) => blob([
  [12, 19 - 5.5 * s, 0], [12 + 1.7 * s, 19 - 2.6 * s], [12 + 1.1 * s, 19 - 0.3 * s],
  [12 - 1.1 * s, 19 - 0.3 * s], [12 - 1.7 * s, 19 - 2.6 * s],
]);

export default registerMorpCon(defineMorpCon({
  name: 'cave',
  title: 'Cave',
  category: 'outdoors',
  tier: 'paid',
  tags: ['cave', 'cavern', 'explore', 'rock', 'spelunk'],
  states: ['dark', 'lit'],
  duration: 600,
  parts: {
    rock: { d: rock },
    ground: { d: line(2.5, 20, 21.5, 20) },
    mouth: { d: mouth, fill: 1, lit: { fill: 0.18 } },
    flame: { d: flame(0.15), origin: [12, 19], opacity: 0, lit: { d: flame(1), opacity: 1 } },
  },
  loops: {
    lit: (t) => {
      const f = Math.sin(t / 120) * 0.6 + Math.sin(t / 71) * 0.4;
      return { flame: { scale: 1 + 0.07 * f, rotate: 3 * Math.sin(t / 230) }, mouth: { opacity: 1 - 0.04 * (1 + f) } };
    },
  },
  transitions: {
    'dark>lit': {
      mouth: { span: 0.7, ease: 'out' },
      flame: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'lit>dark': {
      flame: { span: 0.45, ease: 'in' },
      mouth: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
