/** @mc-source  AI: idle → generating → done — the sparkles pulse while working. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, sparkle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'sparkle',
  title: 'AI Generate',
  category: 'ai',
  tier: 'paid',
  tags: ['ai', 'sparkle', 'magic', 'generate', 'assistant', 'thinking', 'done'],
  states: ['idle', 'generating', 'done'],
  revert: { done: 1800 },
  duration: 520,
  parts: {
    big: { d: sparkle(10.5, 13, 8, 2.2), origin: [10.5, 13], done: { scale: 0.3, opacity: 0, rotate: 45 } },
    small: { d: sparkle(18.5, 5.5, 3, 0.9), origin: [18.5, 5.5], done: { scale: 0, opacity: 0 } },
    dot: { d: sparkle(19.5, 18, 1.8, 0.6), origin: [19.5, 18], done: { scale: 0, opacity: 0 } },
    check: { d: poly([5.5, 12.5], [10, 17], [19, 7.5]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    generating: (t) => {
      const w = (period, phase = 0) => 0.5 - 0.5 * Math.cos(((t / period) + phase) * Math.PI * 2);
      return {
        big: { scale: 0.86 + 0.18 * w(1100), rotate: Math.sin((t / 1100) * Math.PI * 2) * 6 },
        small: { scale: 0.5 + 0.7 * w(1100, 0.33), rotate: t * 0.12 },
        dot: { scale: 0.4 + 0.8 * w(1100, 0.66) },
      };
    },
  },
  transitions: {
    'generating>done': { big: { span: 0.55, ease: 'in' }, small: { span: 0.4 }, dot: { span: 0.4 }, check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 } },
    'done>idle': { check: { span: 0.35 }, big: { delay: 0.25, span: 0.75, ease: 'outBack' }, small: { delay: 0.4, span: 0.6, ease: 'outBack' }, dot: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
