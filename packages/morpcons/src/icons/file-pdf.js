/** @mc-source  PDF File: idle ↔ exported — the folded corner flips flat and the label band slides out past the page edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const BAND = rect(8, 12, 11, 6, 1.5);
const out = { exported: { x: -5 } };

export default registerMorpCon(defineMorpCon({
  name: 'file-pdf',
  title: 'PDF File',
  category: 'documents',
  tier: 'free',
  tags: ['pdf', 'file', 'document', 'export', 'acrobat'],
  states: ['idle', 'exported'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: BAND, fill: 1, maskWidth: 2.4, ...out },
    page: { d: PAGE, mask: 'm' },
    fold: {
      d: 'M 14 3 L 14 7 L 15 8 L 19 8',
      exported: { d: 'M 14 3 L 18 3 L 19 4 L 19 8' },
    },
    band: { d: BAND, ...out },
    text: { d: line(11, 15, 16, 15), ...out },
  },
  timing: {
    fold: { span: 0.6, ease: 'outBack' },
    m: { delay: 0.15, span: 0.85, ease: 'outBack' },
    band: { delay: 0.15, span: 0.85, ease: 'outBack' },
    text: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
}));
