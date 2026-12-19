/** @mc-source  Restore File: deleted ↔ restored — the page rises out of the bin, the bin drops away and a curved restore arrow wraps the page corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line } from '../shapes.js';

const page = (l, t, r, b, f) =>
  `M ${r - f} ${t} L ${l + 2} ${t} A 2 2 0 0 0 ${l} ${t + 2} L ${l} ${b - 2} A 2 2 0 0 0 ${l + 2} ${b} L ${r - 2} ${b} A 2 2 0 0 0 ${r} ${b - 2} L ${r} ${t + f} Z`;
const fold = (t, r, f) => `M ${r - f} ${t} L ${r - f} ${t + f - 1.5} A 1.5 1.5 0 0 0 ${r - f + 1.5} ${t + f} L ${r} ${t + f}`;
// counterclockwise restore arrow around the badge center
const B = [17.5, 17.5];
const R = 3.6;
const ARC = arc(B[0], B[1], R, -20, 235);
const head = arcHead(B[0], B[1], R, 235, 2.4);
const gone = { opacity: 0, restored: { opacity: 1 } };
const bin = { origin: [12, 21], restored: { opacity: 0, scale: 0.4 } };

export default registerMorpCon(defineMorpCon({
  name: 'restore',
  title: 'Restore File',
  category: 'documents',
  tier: 'paid',
  tags: ['restore', 'recover', 'undelete', 'trash', 'bring back'],
  states: ['deleted', 'restored'],
  duration: 720,
  parts: {
    m: { role: 'mask', d: ARC + ' ' + head, maskWidth: 5, ...gone },
    page: { d: page(8, 3.5, 16, 10, 3), mask: 'm', restored: { d: page(5, 3, 19, 21, 5) } },
    fold: { d: fold(3.5, 16, 3), restored: { d: fold(3, 19, 5) } },
    lid: { d: line(4, 10, 20, 10), ...bin },
    can: { d: 'M 6 10 L 7 19.5 A 1.5 1.5 0 0 0 8.5 21 L 15.5 21 A 1.5 1.5 0 0 0 17 19.5 L 18 10', ...bin },
    ribs: { d: 'M 10 13.5 L 10 17.5 M 14 13.5 L 14 17.5', ...bin },
    arrow: { d: ARC, draw: 0, restored: { draw: 1 } },
    head: { d: head, ...gone },
  },
  transitions: {
    'deleted>restored': {
      lid: { span: 0.4 }, can: { span: 0.4 }, ribs: { span: 0.3 },
      page: { delay: 0.15, span: 0.6, ease: 'outBack' }, fold: { delay: 0.15, span: 0.6, ease: 'outBack' },
      m: { delay: 0.5, span: 0.3 },
      arrow: { delay: 0.5, span: 0.5, ease: 'out' },
      head: { delay: 0.85, span: 0.15 },
    },
    'restored>deleted': {
      arrow: { span: 0.3 }, head: { span: 0.15 }, m: { span: 0.3 },
      page: { delay: 0.2, span: 0.6 }, fold: { delay: 0.2, span: 0.6 },
      lid: { delay: 0.5, span: 0.5, ease: 'outBack' }, can: { delay: 0.5, span: 0.5, ease: 'outBack' }, ribs: { delay: 0.5, span: 0.5 },
    },
  },
}));
