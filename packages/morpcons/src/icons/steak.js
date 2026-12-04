/** @mc-source  Steak: raw ↔ cooked — diagonal grill marks sear across the meat one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const shape = [[3.5, 11.5], [6.5, 6.5], [12, 6.5], [16, 9.5], [20.5, 8.5], [21, 13.5], [16, 17.5], [10, 18], [5.5, 16.5]];

export default registerMorpCon(defineMorpCon({
  name: 'steak',
  title: 'Steak',
  category: 'food',
  tier: 'paid',
  tags: ['steak', 'meat', 'beef', 'grill', 'dinner'],
  states: ['raw', 'cooked'],
  duration: 600,
  parts: {
    meat: { d: blob(shape) },
    bone: { d: circle(16.5, 13.5, 0.9) },
    fat: { d: blob([[7, 11], [11.5, 9], [15, 11.5]], { closed: false }) },
    m1: { d: line(6.5, 16, 8.5, 13), draw: 0, cooked: { draw: 1 } },
    m2: { d: line(9.5, 16, 11.5, 13), draw: 0, cooked: { draw: 1 } },
    m3: { d: line(12.5, 16, 14.5, 14.5), draw: 0, cooked: { draw: 1 } },
  },
  transitions: {
    'raw>cooked': {
      m1: { span: 0.45, ease: 'out' },
      m2: { delay: 0.2, span: 0.45, ease: 'out' },
      m3: { delay: 0.4, span: 0.45, ease: 'out' },
      meat: { delay: 0.5, span: 0.5, pop: 0.05 },
    },
    'cooked>raw': {
      m3: { span: 0.4 },
      m2: { delay: 0.1, span: 0.4 },
      m1: { delay: 0.2, span: 0.4 },
    },
  },
}));
