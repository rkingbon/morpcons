/** @mc-source  Monospace: proportional ↔ monospace — an i and n snap into equal cells, the i grows slab serifs and the cell bars appear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const open = { closed: false };
// n arch + right stem as one stroke starting on the left stem
const arch = (x) => blob([[x, 13, 0], [x + 1, 10.6], [x + 2.6, 9.6], [x + 4.2, 10.6], [x + 5, 13, 0], [x + 5, 17, 0]], open);

export default registerMorpCon(defineMorpCon({
  name: 'monospace',
  title: 'Monospace',
  category: 'type',
  tier: 'paid',
  tags: ['monospace', 'fixed width', 'code font', 'mono', 'typewriter font', 'grid'],
  states: ['proportional', 'monospace'],
  duration: 560,
  parts: {
    iStem: { d: line(5.5, 9.5, 5.5, 17), monospace: { d: line(7.5, 9.5, 7.5, 17) } },
    iDot: { d: line(5.5, 5.5, 5.5, 5.6), monospace: { d: line(7.5, 5.5, 7.5, 5.6) } },
    iFoot: { d: line(5.5, 17, 5.5, 17), opacity: 0, monospace: { d: line(5, 17, 10, 17), opacity: 1 } },
    iTop: { d: line(5.5, 9.5, 5.5, 9.5), opacity: 0, monospace: { d: line(5, 9.5, 7.5, 9.5), opacity: 1 } },
    nStem: { d: line(10, 9.5, 10, 17), monospace: { d: line(14.5, 9.5, 14.5, 17) } },
    nArch: { d: arch(10), monospace: { d: arch(14.5) } },
    bar1: { d: line(5, 20.5, 10, 20.5), draw: 0, opacity: 0.45, monospace: { draw: 1 } },
    bar2: { d: line(14, 20.5, 19, 20.5), draw: 0, opacity: 0.45, monospace: { draw: 1 } },
  },
  timing: {
    nStem: { span: 0.8 }, nArch: { span: 0.8 },
    iStem: { span: 0.8 }, iDot: { span: 0.8 },
  },
  transitions: {
    'proportional>monospace': {
      iFoot: { delay: 0.45, span: 0.55, ease: 'outBack' },
      iTop: { delay: 0.45, span: 0.55, ease: 'outBack' },
      bar1: { delay: 0.5, span: 0.5 },
      bar2: { delay: 0.55, span: 0.45 },
    },
    'monospace>proportional': {
      iFoot: { span: 0.4 }, iTop: { span: 0.4 }, bar1: { span: 0.4 }, bar2: { span: 0.4 },
      nStem: { delay: 0.2, span: 0.8 }, nArch: { delay: 0.2, span: 0.8 },
      iStem: { delay: 0.2, span: 0.8 }, iDot: { delay: 0.2, span: 0.8 },
    },
  },
}));
