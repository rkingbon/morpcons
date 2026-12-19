/** @mc-source  Import File: idle ↔ imported — the arrow slides in through the page's left edge and the text lines fill in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const SH0 = line(2, 13, 8, 13);
const HD0 = poly([5.5, 10.5], [8, 13], [5.5, 15.5]);
const SH1 = line(6.5, 13, 13, 13);
const HD1 = poly([10.5, 10.5], [13, 13], [10.5, 15.5]);

export default registerMorpCon(defineMorpCon({
  name: 'file-import',
  title: 'Import File',
  category: 'documents',
  tier: 'free',
  tags: ['import', 'load', 'open file', 'upload', 'bring in'],
  states: ['idle', 'imported'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: `${SH0} ${HD0}`, maskWidth: 2.4, imported: { d: `${SH1} ${HD1}` } },
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z', mask: 'm' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    shaft: { d: SH0, imported: { d: SH1 } },
    head: { d: HD0, imported: { d: HD1 } },
    l1: { d: line(9, 8, 11, 8), draw: 0, imported: { draw: 1 } },
    l2: { d: line(8.5, 18, 15.5, 18), draw: 0, imported: { draw: 1 } },
  },
  timing: {
    m: { span: 0.6, ease: 'outBack' }, shaft: { span: 0.6, ease: 'outBack' }, head: { span: 0.6, ease: 'outBack' },
    l1: { delay: 0.45, span: 0.5 }, l2: { delay: 0.55, span: 0.45 },
  },
}));
