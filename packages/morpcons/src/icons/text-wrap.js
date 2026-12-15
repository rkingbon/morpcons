/** @mc-source  Text Wrap: nowrap ↔ wrap — the middle line running past the margin bends down at the edge and its arrow turns back to continue on the next line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'text-wrap',
  title: 'Text Wrap',
  category: 'text',
  tier: 'paid',
  tags: ['text wrap', 'wrap', 'word wrap', 'overflow', 'line', 'break'],
  states: ['nowrap', 'wrap'],
  duration: 640,
  parts: {
    edge: { d: line(19, 3, 19, 21), opacity: 0.35, wrap: { opacity: 0 } },
    l1: { d: line(3, 6, 16, 6) },
    mid: {
      d: 'M 3 12 L 15 12 C 17.5 12 19.5 12 22 12 L 22 12',
      wrap: { d: 'M 3 12 L 15 12 C 19 12 19 18 15 18 L 13.5 18' },
    },
    head: { d: poly([19.5, 9.5], [22, 12], [19.5, 14.5]), wrap: { d: poly([15.5, 15.5], [13, 18], [15.5, 20.5]) } },
    l3: { d: line(3, 18, 8, 18) },
  },
  timing: {
    mid: { span: 0.7, ease: 'inOut' },
    head: { span: 0.7, ease: 'inOut' },
    edge: { span: 0.4 },
  },
  transitions: { 'wrap>nowrap': { edge: { delay: 0.5, span: 0.5 } } },
}));
