/** @mc-source  Toilet: idle → flushing — the tank lever dips and a swirl spins in the bowl. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'toilet',
  title: 'Toilet',
  category: 'household',
  tier: 'paid',
  tags: ['toilet', 'restroom', 'wc', 'bathroom', 'flush'],
  states: ['idle', 'flushing'],
  duration: 600,
  parts: {
    tank: { d: rect(3, 3, 7, 8, 1.5) },
    lever: { d: line(10, 5.5, 13, 5.5), origin: [10, 5.5], flushing: { rotate: 30 } },
    bowl: { d: 'M 3 11 L 21 11 C 21 15.5 17.8 17.5 13.5 17.5 L 8 17.5' },
    base: { d: poly([8, 17.5], [8.5, 21], [14, 21], [13.5, 17.5]) },
    swirl: { d: arc(15, 13.8, 1.8, 0, 270), origin: [15, 13.8], draw: 0, flushing: { draw: 1 } },
    tip: { d: arcHead(15, 13.8, 1.8, 270, 1.4), origin: [15, 13.8], opacity: 0, flushing: { opacity: 1 } },
  },
  loops: {
    flushing: (t) => ({ swirl: { rotate: t * 0.5 }, tip: { rotate: t * 0.5 } }),
  },
  transitions: {
    'idle>flushing': { lever: { span: 0.3, ease: 'out' }, swirl: { delay: 0.25, span: 0.6, ease: 'out' }, tip: { delay: 0.6, span: 0.3 } },
    'flushing>idle': { tip: { span: 0.2 }, swirl: { span: 0.5 }, lever: { delay: 0.3, span: 0.5, ease: 'outBack' } },
  },
}));
