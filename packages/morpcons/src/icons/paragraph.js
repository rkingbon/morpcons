/** @mc-source  Paragraph Mark: hidden ↔ shown — beside the text lines a faint pilcrow inks in: its loop draws, then its two stems drop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const BOWL = 'M 21 4 H 15 C 9.4 4 9.4 13 15 13 H 17';
const S1 = line(17, 4, 17, 20);
const S2 = line(21, 4, 21, 20);

export default registerMorpCon(defineMorpCon({
  name: 'paragraph',
  title: 'Paragraph Mark',
  category: 'text',
  tier: 'paid',
  tags: ['paragraph', 'pilcrow', 'formatting marks', 'invisible', 'show marks', 'text'],
  states: ['hidden', 'shown'],
  duration: 640,
  parts: {
    ghost: { d: `${BOWL} ${S1} ${S2}`, opacity: 0.28, shown: { opacity: 0 } },
    l1: { d: line(3, 8, 8, 8) },
    l2: { d: line(3, 13, 8, 13) },
    l3: { d: line(3, 18, 12.5, 18) },
    bowl: { d: BOWL, draw: 0, shown: { draw: 1 } },
    s1: { d: S1, draw: 0, shown: { draw: 1 } },
    s2: { d: S2, draw: 0, shown: { draw: 1 } },
  },
  transitions: {
    'hidden>shown': {
      bowl: { span: 0.5, ease: 'out' },
      s1: { delay: 0.35, span: 0.45, ease: 'out' },
      s2: { delay: 0.5, span: 0.45, ease: 'out' },
      ghost: { delay: 0.6, span: 0.4 },
    },
    'shown>hidden': {
      ghost: { span: 0.3 },
      s2: { span: 0.4, ease: 'in' },
      s1: { delay: 0.1, span: 0.4, ease: 'in' },
      bowl: { delay: 0.3, span: 0.6, ease: 'in' },
    },
  },
}));
