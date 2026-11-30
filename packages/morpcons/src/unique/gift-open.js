/** @mc-source  Gift: wrapped → opened — the lid flips off and the bow springs up into a sparkling star. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, polar, rect } from '../shapes.js';

// Bow: a figure-eight of two loops meeting on the lid. 8 points.
const bow = [
  [12, 7.6, 0], [9.8, 4.8], [7.8, 4.2], [7.9, 6.6], [12, 7.6, 0], [16.1, 6.6], [16.2, 4.2], [14.2, 4.8],
];
// Star: 4 sharp tips and 4 soft waists, lined up with the bow.
const star = align(
  Array.from({ length: 8 }, (_, i) => [...polar(16.4, 8, i % 2 ? 1.1 : 3,  -90 + i * 45), i % 2 ? 0.5 : 0]),
  bow,
);

export default registerMorpCon(defineMorpCon({
  name: 'gift-open',
  title: 'Gift Open',
  category: 'commerce',
  tier: 'free',
  tags: ['gift', 'present', 'box', 'surprise', 'reward', 'bonus', 'birthday', 'unbox'],
  states: ['wrapped', 'opened'],
  duration: 700,
  parts: {
    box: { d: rect(5.2, 12, 13.6, 8.8, 1.6) },
    ribbon: { d: line(12, 12, 12, 20.8) },
    lid: { d: rect(3.8, 8, 16.4, 4, 1.2), origin: [5, 12], opened: { rotate: -42, scale: 0.86 } },
    lidRibbon: { d: line(12, 8, 12, 12), origin: [5, 12], opened: { rotate: -42, scale: 0.86, opacity: 0 } },
    bow: { d: blob(bow), opened: { d: blob(star) } },
  },
  transitions: {
    'wrapped>opened': {
      lid: { span: 0.55, ease: 'outBack' },
      lidRibbon: { span: 0.4 },
      bow: { delay: 0.2, span: 0.8, ease: 'spring', hop: 2 },
    },
    'opened>wrapped': {
      bow: { span: 0.6, ease: 'inOut' },
      lid: { delay: 0.35, span: 0.55, ease: 'inOut' },
      lidRibbon: { delay: 0.6, span: 0.4 },
    },
  },
}));
