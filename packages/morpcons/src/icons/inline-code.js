/** @mc-source  Inline Code: off ↔ on — backticks slide in to hug the word and a soft rounded box draws in behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const tick = (x) => line(x, 11.6, x + 1.4, 14.2);

export default registerMorpCon(defineMorpCon({
  name: 'inline-code',
  title: 'Inline Code',
  category: 'text',
  tier: 'paid',
  tags: ['inline code', 'code', 'monospace', 'backtick', 'format', 'snippet'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    box: { d: rect(2, 7, 20, 12, 3.5), draw: 0, opacity: 0.55, on: { draw: 1 } },
    word: { d: line(8.5, 13, 15.5, 13), on: { d: line(9.5, 13, 14.5, 13) } },
    a: { d: tick(5.4), opacity: 0.35, x: -2.5, on: { opacity: 1, x: 0 } },
    b: { d: tick(17.2), opacity: 0.35, x: 2.5, on: { opacity: 1, x: 0 } },
  },
  transitions: {
    'off>on': {
      word: { span: 0.5 },
      a: { delay: 0.15, span: 0.55, ease: 'outBack' },
      b: { delay: 0.15, span: 0.55, ease: 'outBack' },
      box: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'on>off': { box: { span: 0.4 }, a: { delay: 0.2, span: 0.5 }, b: { delay: 0.2, span: 0.5 }, word: { delay: 0.4, span: 0.6 } },
  },
}));
