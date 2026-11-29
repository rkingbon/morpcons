/** @mc-source  Linked ↔ Unlinked — the two links pull apart and break marks spark in the gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Drawn horizontally, then every part is tilted -45° around the center.
const T = -45;
const d = 1.6; // how far each half travels when unlinked (screen px along the diagonal)

export default registerMorpCon(defineMorpCon({
  name: 'link',
  title: 'Link',
  category: 'actions',
  tier: 'free',
  tags: ['link', 'chain', 'url', 'hyperlink', 'unlink', 'connect', 'linked', 'unlinked'],
  states: ['linked', 'unlinked'],
  duration: 480,
  parts: {
    left: {
      d: 'M 10 16 L 7 16 A 4 4 0 0 1 7 8 L 10 8',
      rotate: T,
      unlinked: { x: -d, y: d },
    },
    right: {
      d: 'M 14 8 L 17 8 A 4 4 0 0 1 17 16 L 14 16',
      rotate: T,
      unlinked: { x: d, y: -d },
    },
    bar: { d: line(9, 12, 15, 12), rotate: T, unlinked: { d: line(12, 12, 12, 12), opacity: 0 } },
    tickA: { d: line(12, 6, 12, 4), rotate: T, draw: 0, unlinked: { draw: 1 } },
    tickB: { d: line(12, 18, 12, 20), rotate: T, draw: 0, unlinked: { draw: 1 } },
  },
  timing: { left: { ease: 'outBack' }, right: { ease: 'outBack' } },
  transitions: {
    'linked>unlinked': { bar: { span: 0.45 }, tickA: { delay: 0.4, span: 0.6, ease: 'out' }, tickB: { delay: 0.45, span: 0.55, ease: 'out' } },
    'unlinked>linked': { tickA: { span: 0.35 }, tickB: { span: 0.35 }, left: { delay: 0.15, span: 0.85 }, right: { delay: 0.15, span: 0.85 }, bar: { delay: 0.45, span: 0.55, ease: 'out' } },
  },
}));
