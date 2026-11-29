/** @mc-source  Regenerate: idle → regenerating → done — the arrow spins around its sparkle, then closes into a ring with a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, poly, sparkle } from '../shapes.js';

const R = 8.5;
export default registerMorpCon(defineMorpCon({
  name: 'regenerate',
  title: 'Regenerate',
  category: 'ai',
  tier: 'paid',
  tags: ['regenerate', 'retry', 'reroll', 'ai', 'redo', 'refresh', 'variation', 'done'],
  states: ['idle', 'regenerating', 'done'],
  revert: { done: 1700 },
  duration: 520,
  parts: {
    loop: { d: arc(12, 12, R, -50, 225), done: { d: arc(12, 12, R, -90, 270) } },
    head: { d: arcHead(12, 12, R, 225, 3.4), done: { d: arcHead(12, 12, R, 270, 3.4), opacity: 0 } },
    spark: { d: sparkle(12, 12, 3.8, 1.1), done: { scale: 0, opacity: 0, rotate: 90 } },
    check: { d: poly([8.2, 12.3], [11, 15], [16, 9.5]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    regenerating: (t) => {
      const r = t * 0.5;
      return { loop: { rotate: r }, head: { rotate: r }, spark: { rotate: -t * 0.2, scale: 0.85 + 0.15 * Math.cos((t / 400) * Math.PI) } };
    },
  },
  transitions: {
    'regenerating>done': { spark: { span: 0.45, ease: 'in' }, head: { span: 0.4 }, check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 } },
    'done>idle': { check: { span: 0.35 }, spark: { delay: 0.3, span: 0.7, ease: 'outBack' }, head: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
