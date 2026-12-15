/** @mc-source  AI Label: hidden ↔ shown — the letters AI slide into the empty tag and a sparkle blinks on its corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect, sparkle } from '../shapes.js';

const SP = [19.5, 5];
const hide = { x: -4, opacity: 0 };
const show = { x: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'ai-badge',
  title: 'AI Label',
  category: 'ai',
  tier: 'paid',
  tags: ['ai label', 'ai generated', 'badge', 'disclosure', 'tag', 'content'],
  states: ['hidden', 'shown'],
  duration: 560,
  parts: {
    tag: { d: rect(2, 8.5, 16, 11.5, 2.5) },
    a: { d: poly([5.6, 17], [8, 11.3], [10.4, 17]), ...hide, shown: show },
    bar: { d: line(6.6, 15, 9.4, 15), ...hide, shown: show },
    i: { d: line(13.8, 11.3, 13.8, 17), ...hide, shown: show },
    spark: { d: sparkle(SP[0], SP[1], 2.8, 0.85), origin: SP, scale: 0, opacity: 0, shown: { scale: 1, opacity: 1 } },
  },
  timing: {
    a: { span: 0.6, ease: 'out' },
    bar: { span: 0.6, ease: 'out' },
    i: { delay: 0.12, span: 0.6, ease: 'out' },
    spark: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'shown>hidden': { spark: { delay: 0, span: 0.35 }, a: { delay: 0.2, span: 0.6, ease: 'in' }, bar: { delay: 0.2, span: 0.6, ease: 'in' }, i: { delay: 0.1, span: 0.6, ease: 'in' } },
  },
  loops: {
    shown: (t) => {
      const p = (t / 2400) % 1;
      return { spark: { scale: p < 0.15 ? 1 - 0.6 * Math.sin((p / 0.15) * Math.PI) : 1 } };
    },
  },
}));
