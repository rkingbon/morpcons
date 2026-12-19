/** @mc-source  Preview File: hidden ↔ previewing — the closed eye on the page opens and its pupil scans across the lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const lid = (y) => `M 7.5 14 Q 12 ${y} 16.5 14`;

export default registerMorpCon(defineMorpCon({
  name: 'file-preview',
  title: 'Preview File',
  category: 'documents',
  tier: 'paid',
  tags: ['preview', 'quick look', 'view', 'peek', 'open'],
  states: ['hidden', 'previewing'],
  duration: 520,
  parts: {
    page: { d: PAGE },
    fold: { d: FOLD },
    upper: { d: lid(16.5), previewing: { d: lid(9.5) } },
    lower: { d: lid(16.5), previewing: { d: lid(18.5) } },
    lashes: { d: 'M 9 16.2 L 8.4 17.6 M 12 16.9 L 12 18.4 M 15 16.2 L 15.6 17.6', previewing: { opacity: 0, draw: 0 } },
    pupil: { d: circle(12, 14, 1.3), origin: [12, 14], scale: 0, opacity: 0, previewing: { scale: 1, opacity: 1 } },
  },
  loops: {
    previewing: (t) => ({ pupil: { x: 1.6 * Math.sin(t / 380) } }),
  },
  timing: { upper: { ease: 'outBack' }, lower: { ease: 'outBack' }, pupil: { delay: 0.3, span: 0.7, ease: 'outBack' } },
}));
