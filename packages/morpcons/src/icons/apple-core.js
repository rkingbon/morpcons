/** @mc-source  Apple → Bitten → Core — a bite takes a scallop out of one side, then the other, leaving the core. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Right half between the top and bottom dips, top to bottom (9 points each).
const appleR = [[14.6, 6], [17.4, 6.2], [19.3, 7.9], [20.2, 10.4], [20.3, 12.9], [19.7, 15.5], [18.4, 18], [16.6, 19.9], [14.4, 20.6]];
const bitR = [[14.6, 6], [17.2, 6.3], [18.9, 7.7, 0.15], [16.4, 9.2], [17.9, 11.4, 0.15], [16.4, 13.6], [19.1, 15.2, 0.15], [17.8, 18.4], [14.4, 20.6]];
const coreR = [[14, 6.4], [15.6, 6.8], [16.2, 8, 0.1], [14.4, 9.6], [14, 12.6, 0.4], [14.4, 15.6], [16.2, 17.2, 0.1], [16.2, 19.2], [14.2, 20.4]];

const mirror = (side) => side.map(([x, y, k]) => (k == null ? [24 - x, y] : [24 - x, y, k])).reverse();
const outline = (right, left) => [[12, 7.6, 0.3], ...right, [12, 20, 0.5], ...mirror(left)];

export default registerMorpCon(defineMorpCon({
  name: 'apple-core',
  title: 'Apple to Core',
  category: 'nature',
  tier: 'paid',
  tags: ['apple', 'core', 'bite', 'eat', 'fruit', 'food', 'snack', 'healthy', 'consume', 'progress'],
  states: ['apple', 'bitten', 'core'],
  duration: 560,
  parts: {
    body: {
      d: blob(outline(appleR, appleR)),
      bitten: { d: blob(outline(bitR, appleR)) },
      core: { d: blob(outline(coreR, coreR)) },
    },
    stem: { d: blob([[12, 7.4], [12.2, 5.4], [11.6, 3.4]], { closed: false }) },
    leaf: { d: blob([[12.6, 5, 0], [14.2, 2.9], [17.2, 2.6, 0], [15.8, 4.6]]), origin: [12.6, 5], core: { rotate: 25, opacity: 0, scale: 0.4 } },
  },
  transitions: {
    'apple>bitten': { body: { span: 0.55, ease: 'out' } },
    'bitten>core': {
      body: { span: 0.6, ease: 'out' },
      leaf: { delay: 0.35, span: 0.65, ease: 'in' },
    },
    'apple>core': {
      body: { span: 0.7, ease: 'out' },
      leaf: { delay: 0.35, span: 0.65, ease: 'in' },
    },
    'core>bitten': {
      leaf: { span: 0.5, ease: 'outBack' },
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
    'bitten>apple': { body: { span: 0.8, ease: 'inOut' } },
    'core>apple': {
      leaf: { span: 0.5, ease: 'outBack' },
      body: { delay: 0.1, span: 0.85, ease: 'spring' },
    },
  },
}));
