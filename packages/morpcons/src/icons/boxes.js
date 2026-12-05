/** @mc-source  Boxes: few ↔ many — the pair settles down to make room and a third box drops onto the stack, landing with a bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const low = (base, many) => ({ d: base, many: { d: many } });

export default registerMorpCon(defineMorpCon({
  name: 'boxes',
  title: 'Boxes',
  category: 'shipping',
  tier: 'paid',
  tags: ['boxes', 'stack', 'inventory', 'moving', 'storage'],
  states: ['few', 'many'],
  duration: 620,
  parts: {
    boxL: low(rect(3, 7.5, 8.5, 9, 1), rect(3, 12, 8.5, 9, 1)),
    tapeL: low(line(7.25, 7.5, 7.25, 10.5), line(7.25, 12, 7.25, 15)),
    boxR: low(rect(12.5, 7.5, 8.5, 9, 1), rect(12.5, 12, 8.5, 9, 1)),
    tapeR: low(line(16.75, 7.5, 16.75, 10.5), line(16.75, 12, 16.75, 15)),
    boxT: { d: rect(7.75, 3, 8.5, 9, 1), opacity: 0, y: -4, many: { opacity: 1, y: 0 } },
    tapeT: { d: line(12, 3, 12, 6), opacity: 0, y: -4, many: { opacity: 1, y: 0 } },
  },
  transitions: {
    'few>many': {
      boxL: { span: 0.5 }, tapeL: { span: 0.5 }, boxR: { span: 0.5 }, tapeR: { span: 0.5 },
      boxT: { delay: 0.3, span: 0.7, ease: 'in', hop: 0.8 }, tapeT: { delay: 0.3, span: 0.7, ease: 'in', hop: 0.8 },
    },
    'many>few': {
      boxT: { span: 0.5, ease: 'out' }, tapeT: { span: 0.5, ease: 'out' },
      boxL: { delay: 0.3, span: 0.7, ease: 'outBack' }, tapeL: { delay: 0.3, span: 0.7, ease: 'outBack' },
      boxR: { delay: 0.3, span: 0.7, ease: 'outBack' }, tapeR: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
