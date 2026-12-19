/** @mc-source  Tooltip: hidden ↔ shown — a small box with a pointer tail pops up above the hover dot and bounces once. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Rounded box (x 4..20, y 3..13) with a tail pointing down to (12, 16).
const BOX = 'M 6 3 L 18 3 C 19.1 3 20 3.9 20 5 L 20 11 C 20 12.1 19.1 13 18 13 L 14.5 13 L 12 15.5 L 9.5 13 L 6 13 C 4.9 13 4 12.1 4 11 L 4 5 C 4 3.9 4.9 3 6 3 Z';
const tip = { origin: [12, 16], opacity: 0.3, scale: 0.55, shown: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'tooltip',
  title: 'Tooltip',
  category: 'layout',
  tier: 'free',
  tags: ['tooltip', 'hint', 'popover', 'help', 'info', 'hover'],
  states: ['hidden', 'shown'],
  duration: 600,
  parts: {
    box: { d: BOX, ...tip },
    text: { d: line(8, 8, 16, 8), ...tip, opacity: 0, shown: { opacity: 1, scale: 1 } },
    dot: { d: circle(12, 19.5, 1.5), fill: 1 },
  },
  timing: { box: { span: 1, ease: 'spring' }, text: { delay: 0.1, span: 0.9, ease: 'spring' } },
  transitions: { 'shown>hidden': { box: { span: 0.6, ease: 'inOut' }, text: { delay: 0, span: 0.4, ease: 'inOut' } } },
}));
