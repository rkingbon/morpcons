/** @mc-source  Reduce Motion: full ↔ reduced — the speed lines behind the ball shrink to dots and the ball eases back to rest. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'motion-reduce',
  title: 'Reduce Motion',
  category: 'inclusive',
  tier: 'free',
  tags: ['reduce motion', 'animation', 'vestibular', 'motion sensitivity', 'settings', 'calm'],
  states: ['full', 'reduced'],
  duration: 560,
  parts: {
    ball: { d: circle(15.5, 12, 5.5), reduced: { d: circle(14.5, 12, 5.5) } },
    s1: { d: line(3, 8, 8.5, 8), reduced: { d: line(4, 8, 4, 8) } },
    s2: { d: line(2.5, 12, 7, 12), reduced: { d: line(4, 12, 4, 12) } },
    s3: { d: line(3, 16, 8.5, 16), reduced: { d: line(4, 16, 4, 16) } },
  },
  transitions: {
    'full>reduced': {
      s1: { span: 0.55, ease: 'inOut' }, s2: { delay: 0.08, span: 0.55 }, s3: { delay: 0.16, span: 0.55 },
      ball: { delay: 0.2, span: 0.8, ease: 'out' },
    },
    'reduced>full': {
      ball: { span: 0.6, ease: 'outBack' },
      s1: { delay: 0.25, span: 0.6, ease: 'out' }, s2: { delay: 0.3, span: 0.6, ease: 'out' }, s3: { delay: 0.35, span: 0.6, ease: 'out' },
    },
  },
}));
