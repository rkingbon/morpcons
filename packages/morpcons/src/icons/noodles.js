/** @mc-source  Noodles: idle ↔ lifting — chopsticks rise from the bowl and pull wavy noodle strands up behind them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const strand = (x0, y0, x1, y1, w) => blob([[x0, y0], [x0 + (x1 - x0) / 3 + w, y0 + (y1 - y0) / 3], [x0 + ((x1 - x0) * 2) / 3 - w, y0 + ((y1 - y0) * 2) / 3], [x1, y1]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'noodles',
  title: 'Noodles',
  category: 'food',
  tier: 'paid',
  tags: ['noodles', 'ramen', 'bowl', 'pasta', 'asian'],
  states: ['idle', 'lifting'],
  duration: 600,
  parts: {
    bowl: { d: 'M 3 14 A 9 6.5 0 0 0 21 14' },
    rim: { d: line(2.5, 14, 21.5, 14) },
    chopA: { d: line(14, 5, 10.5, 13), lifting: { d: line(13.5, 2.5, 12, 6.5) } },
    chopB: { d: line(18, 6, 14, 13), lifting: { d: line(17, 3, 15, 6.5) } },
    nA: { d: strand(12, 6.5, 9.5, 12.5, 1.5), draw: 0, lifting: { draw: 1 } },
    nB: { d: strand(15, 6.5, 16.5, 12.5, -1.5), draw: 0, lifting: { draw: 1 } },
  },
  transitions: {
    'idle>lifting': {
      chopA: { span: 0.7, ease: 'outBack' },
      chopB: { delay: 0.05, span: 0.7, ease: 'outBack' },
      nA: { delay: 0.1, span: 0.6, ease: 'out' },
      nB: { delay: 0.2, span: 0.6, ease: 'out' },
    },
    'lifting>idle': {
      nA: { span: 0.4 },
      nB: { span: 0.4 },
      chopA: { delay: 0.2, span: 0.7, ease: 'inOut' },
      chopB: { delay: 0.25, span: 0.7, ease: 'inOut' },
    },
  },
}));
