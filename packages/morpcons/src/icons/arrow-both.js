/** @mc-source  Two-Way Arrow: left → both → right — a second head unfolds out of the shaft's other end, then the first folds back in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const leftOpen = poly([8, 8], [4, 12], [8, 16]);
const leftFolded = poly([8.5, 12], [4, 12], [8.5, 12]);
const rightOpen = poly([16, 8], [20, 12], [16, 16]);
const rightFolded = poly([15.5, 12], [20, 12], [15.5, 12]);

export default registerMorpCon(defineMorpCon({
  name: 'arrow-both',
  title: 'Two-Way Arrow',
  category: 'pointers',
  tier: 'paid',
  tags: ['two way', 'bidirectional', 'both', 'horizontal', 'width', 'arrows'],
  states: ['left', 'both', 'right'],
  duration: 420,
  parts: {
    shaft: { d: line(4, 12, 20, 12) },
    headL: { d: leftOpen, both: { d: leftOpen, opacity: 1 }, right: { d: leftFolded, opacity: 0 } },
    headR: { d: rightFolded, opacity: 0, both: { d: rightOpen, opacity: 1 }, right: { d: rightOpen, opacity: 1 } },
  },
  timing: { headL: { ease: 'outBack' }, headR: { ease: 'outBack' } },
  transitions: {
    'right>left': { headR: { span: 0.55, ease: 'inOut' }, headL: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'both>right': { headL: { ease: 'inOut' } },
    'both>left': { headR: { ease: 'inOut' } },
  },
}));
