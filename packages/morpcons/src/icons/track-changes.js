/** @mc-source  Track Changes: off ↔ on — a change bar draws in the margin, one word is struck out and a new word pops in above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'track-changes',
  title: 'Track Changes',
  category: 'text',
  tier: 'paid',
  tags: ['track changes', 'revisions', 'suggest', 'edit mode', 'review', 'markup'],
  states: ['off', 'on'],
  duration: 680,
  parts: {
    bar: { d: line(3, 4, 3, 20), draw: 0, on: { draw: 1 } },
    top: { d: line(7, 5, 21, 5) },
    w1: { d: line(7, 18, 10, 18) },
    w2: { d: line(12.5, 18, 16.5, 18), on: { opacity: 0.4 } },
    w3: { d: line(19, 18, 21, 18) },
    strike: { d: line(12, 20, 17, 16), draw: 0, on: { draw: 1 } },
    word: { d: line(11.5, 13, 17.5, 13), origin: [14.5, 13], opacity: 0, scale: 0.3, y: 2, on: { opacity: 1, scale: 1, y: -1.5 } },
  },
  transitions: {
    'off>on': {
      bar: { span: 0.4, ease: 'out' },
      strike: { delay: 0.15, span: 0.35, ease: 'out' },
      w2: { delay: 0.2, span: 0.4 },
      word: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'on>off': { word: { span: 0.4 }, strike: { delay: 0.3, span: 0.4 }, w2: { delay: 0.4, span: 0.4 }, bar: { delay: 0.5, span: 0.5 } },
  },
}));
