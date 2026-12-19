/** @mc-source  File Version: current ↔ previous — the front page slides back as the older page behind it comes forward with a clock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const pg = ([x, y]) =>
  `M ${x + 8} ${y} L ${x + 2} ${y} A 2 2 0 0 0 ${x} ${y + 2} L ${x} ${y + 14} A 2 2 0 0 0 ${x + 2} ${y + 16} L ${x + 10} ${y + 16} A 2 2 0 0 0 ${x + 12} ${y + 14} L ${x + 12} ${y + 4} Z`;
const fd = ([x, y]) => `M ${x + 8} ${y} L ${x + 8} ${y + 2.8} A 1.2 1.2 0 0 0 ${x + 9.2} ${y + 4} L ${x + 12} ${y + 4}`;
const F = [4, 6]; // front slot
const K = [8, 2]; // back slot
const back = { x: 4, y: -4, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'file-version',
  title: 'File Version',
  category: 'documents',
  tier: 'paid',
  tags: ['version', 'revision', 'history', 'rollback', 'v2'],
  states: ['current', 'previous'],
  duration: 640,
  parts: {
    mA: { role: 'mask', d: pg(F), fill: 1, maskWidth: 2.4, previous: { d: pg(K), opacity: 0 } },
    mB: { role: 'mask', d: pg(K), fill: 1, maskWidth: 2.4, opacity: 0, previous: { d: pg(F), opacity: 1 } },
    pageB: { d: pg(K), mask: 'mA', previous: { d: pg(F) } },
    foldB: { d: fd(K), mask: 'mA', previous: { d: fd(F) } },
    pageA: { d: pg(F), mask: 'mB', previous: { d: pg(K) } },
    foldA: { d: fd(F), mask: 'mB', previous: { d: fd(K) } },
    l1: { d: line(7, 14, 11, 14), previous: back },
    l2: { d: line(7, 17.5, 13, 17.5), previous: back },
    clock: { d: circle(10, 15.5, 3), ...back, previous: { x: 0, y: 0, opacity: 1 } },
    hands: { d: poly([10, 13.8], [10, 15.5], [11.3, 16.4]), ...back, previous: { x: 0, y: 0, opacity: 1 } },
  },
  timing: {
    mA: { span: 0.7 }, mB: { span: 0.7 }, pageA: { span: 0.7 }, foldA: { span: 0.7 }, pageB: { span: 0.7 }, foldB: { span: 0.7 },
    l1: { span: 0.45 }, l2: { span: 0.45 },
    clock: { delay: 0.5, span: 0.5 }, hands: { delay: 0.55, span: 0.45 },
  },
  transitions: {
    'previous>current': {
      clock: { delay: 0, span: 0.45 }, hands: { delay: 0, span: 0.45 },
      l1: { delay: 0.5, span: 0.5 }, l2: { delay: 0.55, span: 0.45 },
    },
  },
}));
