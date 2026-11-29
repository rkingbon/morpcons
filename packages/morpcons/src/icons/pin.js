/** @mc-source  Unpinned ↔ Pinned — the tilted pin straightens, pushes its needle in and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const head = 'M 9 3 L 15 3 L 14.5 9.5 L 18 13 L 18 15 L 6 15 L 6 13 L 9.5 9.5 Z';
const TILT = 35;
const O = [12, 13];

export default registerMorpCon(defineMorpCon({
  name: 'pin',
  title: 'Pin',
  category: 'actions',
  tier: 'paid',
  tags: ['pin', 'pushpin', 'stick', 'fix', 'keep', 'pinned', 'unpinned', 'favorite'],
  states: ['unpinned', 'pinned'],
  duration: 520,
  parts: {
    head: { d: head, origin: O, rotate: TILT, y: -0.5, pinned: { rotate: 0, y: 1, fill: 1 } },
    needle: { d: line(12, 15, 12, 21.5), origin: O, rotate: TILT, y: -0.5, pinned: { d: line(12, 15, 12, 20), rotate: 0, y: 1 } },
  },
  transitions: {
    'unpinned>pinned': { head: { ease: 'outBack', pop: 0.06 }, needle: { ease: 'outBack' } },
    'pinned>unpinned': { head: { ease: 'outBack' }, needle: { ease: 'outBack' } },
  },
}));
