/** @mc-source  Apple: whole ↔ halved — the apple splits down the middle and the halves tilt apart showing their seeds. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Left half of the apple outline, top dimple → round side → bottom dimple.
const leftPts = [[12, 7.5], [8.5, 6], [4.5, 8], [3.5, 13], [5.5, 18.5], [9, 21], [12, 20.2]];
const rightPts = leftPts.map(([x, y]) => [24 - x, y]);

const left = { origin: [12, 21], halved: { x: -1.6, rotate: -9 } };
const right = { origin: [12, 21], halved: { x: 1.6, rotate: 9 } };

export default registerMorpCon(defineMorpCon({
  name: 'apple',
  title: 'Apple',
  category: 'food',
  tier: 'free',
  tags: ['apple', 'fruit', 'healthy', 'snack', 'produce'],
  states: ['whole', 'halved'],
  duration: 560,
  parts: {
    leftSide: { d: blob(leftPts, { closed: false }), ...left },
    leftCut: { d: line(12, 7.5, 12, 20.2), draw: 0, ...left, halved: { ...left.halved, draw: 1 } },
    leftSeed: { d: circle(9.6, 14, 0.9), fill: 1, scale: 0, ...left, halved: { ...left.halved, scale: 1 } },
    rightSide: { d: blob(rightPts, { closed: false }), ...right },
    rightCut: { d: line(12, 7.5, 12, 20.2), draw: 0, ...right, halved: { ...right.halved, draw: 1 } },
    rightSeed: { d: circle(14.4, 14, 0.9), fill: 1, scale: 0, ...right, halved: { ...right.halved, scale: 1 } },
    stem: { d: 'M 12 7.5 C 12 5.5 12.5 4 13.5 3', ...right },
    leaf: { d: blob([[13.6, 5.4, 0], [16.5, 3], [19, 3.4, 0], [16.5, 6]]), ...right },
  },
  transitions: {
    'whole>halved': {
      leftCut: { span: 0.45 },
      rightCut: { span: 0.45 },
      leftSide: { delay: 0.2, span: 0.8, ease: 'outBack' },
      rightSide: { delay: 0.2, span: 0.8, ease: 'outBack' },
      stem: { delay: 0.2, span: 0.8, ease: 'outBack' },
      leaf: { delay: 0.2, span: 0.8, ease: 'outBack' },
      leftSeed: { delay: 0.55, span: 0.45, ease: 'outBack' },
      rightSeed: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'halved>whole': {
      leftSeed: { span: 0.3 },
      rightSeed: { span: 0.3 },
      leftSide: { delay: 0.1, span: 0.7 },
      rightSide: { delay: 0.1, span: 0.7 },
      stem: { delay: 0.1, span: 0.7 },
      leaf: { delay: 0.1, span: 0.7 },
      leftCut: { delay: 0.1, span: 0.7 },
      rightCut: { delay: 0.1, span: 0.7 },
    },
  },
}));
