/** @mc-source  Prompt: empty ↔ typing — the caret blinks in an empty input, then two text lines type in and a sparkle pops at the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect, sparkle } from '../shapes.js';

const S = [19.5, 4];
const blink = (t) => (Math.sin((t / 1000) * Math.PI * 2) > -0.1 ? 1 : 0.05);

export default registerMorpCon(defineMorpCon({
  name: 'prompt',
  title: 'Prompt',
  category: 'ai',
  tier: 'free',
  tags: ['prompt', 'input', 'ai', 'ask', 'instruction', 'query'],
  states: ['empty', 'typing'],
  duration: 560,
  parts: {
    box: { d: rect(2.5, 6.5, 16, 14.5, 3) },
    l1: { d: line(6.5, 11, 14.5, 11), draw: 0, typing: { draw: 1 } },
    l2: { d: line(6.5, 16, 9.5, 16), draw: 0, typing: { draw: 1 } },
    caret: { d: line(6.5, 11, 6.5, 16), typing: { d: line(12.5, 14.5, 12.5, 17.5) } },
    spark: { d: sparkle(S[0], S[1], 2.4, 0.75), origin: S, scale: 0, opacity: 0, rotate: -60, typing: { scale: 1, opacity: 1, rotate: 0 } },
  },
  loops: {
    empty: (t) => ({ caret: { opacity: blink(t) } }),
    typing: (t) => ({ caret: { opacity: blink(t) } }),
  },
  transitions: {
    'empty>typing': {
      l1: { span: 0.5, ease: 'linear' },
      l2: { delay: 0.45, span: 0.3, ease: 'linear' },
      caret: { span: 0.75, ease: 'inOut' },
      spark: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'typing>empty': {
      spark: { span: 0.4, ease: 'in' },
      l2: { span: 0.35 },
      l1: { delay: 0.2, span: 0.5 },
      caret: { delay: 0.1, span: 0.8 },
    },
  },
}));
