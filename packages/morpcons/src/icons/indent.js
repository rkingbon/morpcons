/** @mc-source  Indent ↔ Outdent — the arrowhead flips and the middle lines shift with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'indent',
  title: 'Indent / Outdent',
  category: 'editor',
  tier: 'paid',
  tags: ['indent', 'outdent', 'increase indent', 'decrease indent', 'tab', 'paragraph', 'text', 'nest'],
  states: ['in', 'out'],
  duration: 460,
  parts: {
    top: { d: line(3, 4.5, 21, 4.5) },
    mid1: { d: line(12, 9.5, 21, 9.5), out: { d: line(10.5, 9.5, 21, 9.5) } },
    mid2: { d: line(12, 14.5, 21, 14.5), out: { d: line(10.5, 14.5, 21, 14.5) } },
    bottom: { d: line(3, 19.5, 21, 19.5) },
    head: { d: poly([3.5, 8.5], [7, 12], [3.5, 15.5]), out: { d: poly([7, 8.5], [3.5, 12], [7, 15.5]) } },
  },
  timing: {
    head: { ease: 'outBack' },
    mid1: { delay: 0.1, span: 0.9, ease: 'outBack' },
    mid2: { delay: 0.16, span: 0.84, ease: 'outBack' },
  },
}));
