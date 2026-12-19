/** @mc-source  Split Clip: whole ↔ split — the playhead tick above the clip extends into a razor line that slices down and the two halves push apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const LEFT = 'M 12 8 L 6.5 8 Q 4.5 8 4.5 10 L 4.5 14 Q 4.5 16 6.5 16 L 12 16';
const RIGHT = 'M 12 8 L 17.5 8 Q 19.5 8 19.5 10 L 19.5 14 Q 19.5 16 17.5 16 L 12 16';
const G = 2.5;

export default registerMorpCon(defineMorpCon({
  name: 'split-clip',
  title: 'Split Clip',
  category: 'audio-video',
  tier: 'paid',
  tags: ['split', 'clip', 'cut', 'razor', 'edit'],
  states: ['whole', 'split'],
  duration: 620,
  parts: {
    left: { d: LEFT, split: { x: -G } },
    capL: { d: line(12, 8, 12, 16), opacity: 0, split: { opacity: 1, x: -G } },
    right: { d: RIGHT, split: { x: G } },
    capR: { d: line(12, 8, 12, 16), opacity: 0, split: { opacity: 1, x: G } },
    razor: { d: line(12, 3, 12, 21), draw: 0.17, split: { draw: 1 } },
  },
  timing: {
    razor: { span: 0.45, ease: 'in' },
    left: { delay: 0.4, span: 0.6, ease: 'outBack' }, right: { delay: 0.4, span: 0.6, ease: 'outBack' },
    capL: { delay: 0.4, span: 0.6, ease: 'outBack' }, capR: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'split>whole': {
      razor: { delay: 0, span: 0.4, ease: 'out' },
      left: { delay: 0.3, span: 0.7, ease: 'inOut' }, right: { delay: 0.3, span: 0.7, ease: 'inOut' },
      capL: { delay: 0.3, span: 0.7, ease: 'inOut' }, capR: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
