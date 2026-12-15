/** @mc-source  Shadow: off ↔ on — the card lifts up-left while an offset shadow slides out from behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// The shadow is the visible L of an offset copy (right and bottom edges), rounded like the card.
const shadowL = (o) => {
  const R = o + 13;
  return `M ${R} ${o + 4} L ${R} ${R - 2.5} C ${R} ${R - 1.1} ${R - 1.1} ${R} ${R - 2.5} ${R} L ${o + 4} ${R}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'shadow',
  title: 'Shadow',
  category: 'creative',
  tier: 'paid',
  tags: ['shadow', 'drop', 'effect', 'depth'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    shade: { d: shadowL(5.5), opacity: 0, on: { d: shadowL(7.5), opacity: 0.5 } },
    card: { d: rect(5.5, 5.5, 13, 13, 2.5), on: { d: rect(3.5, 3.5, 13, 13, 2.5) } },
  },
  timing: {
    card: { span: 0.7, ease: 'outBack' },
    shade: { delay: 0.15, span: 0.85, ease: 'out' },
  },
  transitions: {
    'on>off': { shade: { span: 0.7 }, card: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
