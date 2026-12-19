/** @mc-source  Export File: idle ↔ exported — the arrow shoots out through the page's right edge and the page's text line pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const SH0 = line(8.5, 14, 14.5, 14);
const HD0 = poly([12.5, 11.5], [15, 14], [12.5, 16.5]);
const SH1 = line(12, 14, 21.5, 14);
const HD1 = poly([19, 11.5], [21.5, 14], [19, 16.5]);

export default registerMorpCon(defineMorpCon({
  name: 'file-export',
  title: 'Export File',
  category: 'documents',
  tier: 'free',
  tags: ['export', 'save as', 'output', 'download file', 'send out'],
  states: ['idle', 'exported'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: `${SH0} ${HD0}`, maskWidth: 2.4, exported: { d: `${SH1} ${HD1}` } },
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z', mask: 'm' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    text: { d: line(8, 9, 11, 9), origin: [9.5, 9] },
    shaft: { d: SH0, exported: { d: SH1 } },
    head: { d: HD0, exported: { d: HD1 } },
  },
  timing: { m: { ease: 'outBack' }, shaft: { ease: 'outBack' }, head: { ease: 'outBack' } },
  transitions: { 'idle>exported': { text: { pop: 0.2, delay: 0.3, span: 0.7 } } },
}));
