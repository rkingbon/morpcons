/** @mc-source  Ocean Cleanup: polluted ↔ clean — the floating bottle and bag are scooped away, the waves smooth and the water sparkles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect, sparkle } from '../shapes.js';

const WAVE = (y, a) => `M 2 ${y} Q 4.5 ${y - a} 7 ${y} T 12 ${y} T 17 ${y} T 22 ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'ocean',
  title: 'Ocean Cleanup',
  category: 'ecology',
  tier: 'paid',
  tags: ['ocean', 'plastic', 'cleanup', 'sea', 'pollution'],
  states: ['polluted', 'clean'],
  duration: 760,
  parts: {
    w1: { d: WAVE(15, 2), clean: { d: WAVE(15, 0.8) } },
    w2: { d: WAVE(20, 2), clean: { d: WAVE(20, 0.8) } },
    bottle: { d: rect(3, 9, 6, 3.2, 1.2) + ' M 9 10.6 L 10.5 10.6', origin: [6.5, 10.6], rotate: -8, clean: { y: -6, opacity: 0, rotate: -40 } },
    bag: { d: 'M 14 12.5 L 15 8.5 L 19 8.5 L 20 12.5 Z M 15.9 8.5 C 15.9 6.3 18.1 6.3 18.1 8.5', origin: [17, 10], rotate: 6, clean: { y: -6, opacity: 0, rotate: 30 } },
    shine: { d: sparkle(12, 8, 3.2, 0.9), origin: [12, 8], opacity: 0, scale: 0.2, clean: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'polluted>clean': {
      bottle: { span: 0.45, ease: 'in' }, bag: { delay: 0.12, span: 0.45, ease: 'in' },
      w1: { delay: 0.3, span: 0.7 }, w2: { delay: 0.35, span: 0.65 },
      shine: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'clean>polluted': {
      shine: { span: 0.3 }, w1: { span: 0.6 }, w2: { span: 0.6 },
      bottle: { delay: 0.3, span: 0.6, ease: 'outBack' }, bag: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
