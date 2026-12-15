/** @mc-source  Snippet: idle → inserted — a code block drops into the braces, straightens and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const brace = 'M 7 4 C 5.5 4 5 4.8 5 6.5 L 5 10 C 5 11.2 4.4 12 3 12 C 4.4 12 5 12.8 5 14 L 5 17.5 C 5 19.2 5.5 20 7 20';
const mirror = (d) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, x, y) => `${Math.round((24 - parseFloat(x)) * 1000) / 1000} ${y}`);

export default registerMorpCon(defineMorpCon({
  name: 'snippet',
  title: 'Snippet',
  category: 'developer',
  tier: 'paid',
  tags: ['snippet', 'code', 'clip', 'template', 'reuse', 'insert'],
  states: ['idle', 'inserted'],
  duration: 560,
  parts: {
    left: { d: brace },
    right: { d: mirror(brace) },
    block: { d: rect(9.5, 9.5, 5, 5, 1.25), origin: [12, 12], y: -6, rotate: -18, inserted: { y: 0, rotate: 0, fill: 1 } },
  },
  transitions: {
    'idle>inserted': { block: { span: 0.75, ease: 'inOut' } },
    'inserted>idle': { block: { span: 0.75, ease: 'outBack' } },
  },
}));
