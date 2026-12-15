/** @mc-source  Explain: idle ↔ explaining — the question mark's hook unfurls into a text line, its dot stretches into another and a third draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const bubble = 'M 6 3 L 18 3 C 19.7 3 21 4.3 21 6 L 21 14.5 C 21 16.2 19.7 17.5 18 17.5 L 11 17.5 L 6.5 21 L 6.5 17.5 L 6 17.5 C 4.3 17.5 3 16.2 3 14.5 L 3 6 C 3 4.3 4.3 3 6 3 Z';

export default registerMorpCon(defineMorpCon({
  name: 'explain',
  title: 'Explain',
  category: 'ai',
  tier: 'paid',
  tags: ['explain', 'why', 'answer', 'clarify', 'bubble', 'help'],
  states: ['idle', 'explaining'],
  duration: 560,
  parts: {
    bubble: { d: bubble },
    hook: {
      d: 'M 9.6 7.6 C 9.6 6.3 10.6 5.6 12 5.6 C 13.4 5.6 14.4 6.4 14.4 7.6 C 14.4 9.2 12 9.4 12 11',
      explaining: { d: 'M 7 7 C 8 7 9.4 7 10.5 7 C 11.6 7 12.8 7 13.8 7 C 14.8 7 16 7 17 7' },
    },
    mid: { d: line(7, 10.5, 17, 10.5), draw: 0, explaining: { draw: 1 } },
    dot: { d: line(12, 13.9, 12, 13.91), explaining: { d: line(7, 14, 13, 14) } },
  },
  timing: {
    hook: { span: 0.6, ease: 'inOut' },
    dot: { delay: 0.15, span: 0.6, ease: 'inOut' },
    mid: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'explaining>idle': { mid: { delay: 0, span: 0.4 }, hook: { delay: 0.3, span: 0.7 }, dot: { delay: 0.3, span: 0.7 } },
  },
}));
