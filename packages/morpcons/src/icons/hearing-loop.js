/** @mc-source  Hearing Loop: off ↔ active — the T-coil letter draws in beside the ear and pulses while the loop is live. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Lucide-style ear; it steps left to make room for the T at lower right.
const ear = (sx) => `M ${6 + sx} 8.5 A 6.5 6.5 0 1 1 ${19 + sx} 8.5 C ${19 + sx} 14.5 ${13 + sx} 14.5 ${13 + sx} 18.5 A 3.5 3.5 0 1 1 ${6 + sx} 18.5`;
const inner = (sx) => `M ${15 + sx} 8.5 A 2.5 2.5 0 0 0 ${10 + sx} 8.5 L ${10 + sx} 9.5 A 2 2 0 1 1 ${10 + sx} 13.5`;
const T = { x: 18.5, y: 14.5 };

export default registerMorpCon(defineMorpCon({
  name: 'hearing-loop',
  title: 'Hearing Loop',
  category: 'inclusive',
  tier: 'paid',
  tags: ['hearing loop', 't-coil', 'induction loop', 'ear', 'hearing', 'venue'],
  states: ['off', 'active'],
  duration: 560,
  parts: {
    ear: { d: ear(-0.5), active: { d: ear(-3.5) } },
    inner: { d: inner(-0.5), active: { d: inner(-3.5) } },
    bar: { d: line(T.x - 3, T.y, T.x + 3, T.y), origin: [T.x, T.y + 3], draw: 0, active: { draw: 1 } },
    stem: { d: line(T.x, T.y, T.x, T.y + 6.5), origin: [T.x, T.y + 3], draw: 0, active: { draw: 1 } },
  },
  transitions: {
    'off>active': {
      bar: { delay: 0.35, span: 0.4, ease: 'out' }, stem: { delay: 0.55, span: 0.45, ease: 'out' }, ear: { span: 0.5 }, inner: { span: 0.5 },
    },
    'active>off': { stem: { span: 0.35 }, bar: { delay: 0.2, span: 0.35 }, ear: { delay: 0.4, span: 0.6 }, inner: { delay: 0.4, span: 0.6 } },
  },
  loops: {
    active: (t) => {
      const s = 1 + 0.06 * Math.max(0, Math.sin((t / 1000) * Math.PI * 2 * 0.7)) ** 2;
      return { bar: { scale: s }, stem: { scale: s } };
    },
  },
}));
