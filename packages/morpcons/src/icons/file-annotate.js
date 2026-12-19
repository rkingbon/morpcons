/** @mc-source  Annotate File: idle ↔ annotated — a pen pops onto the page corner and the bottom line turns into a handwritten scribble. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polygon } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const xs = [8.5, 9.6, 10.7, 11.8, 12.9, 14];
const flat = blob(xs.map((x) => [x, 15.5]), { closed: false, smooth: 0 });
const wavy = blob(xs.map((x, i) => [x, 15.5 + (i === 0 || i === 5 ? 0 : i % 2 ? -1 : 1)]), { closed: false, smooth: 1 });

// pen lying diagonally across the corner, nib at bottom-left
const T = [14.2, 21.2];
const u = [Math.SQRT1_2, -Math.SQRT1_2];
const n = [Math.SQRT1_2, Math.SQRT1_2];
const at = (a, b) => [T[0] + u[0] * a + n[0] * b, T[1] + u[1] * a + n[1] * b];
const PEN = polygon(T, at(2.6, 1.5), at(9.6, 1.5), at(9.6, -1.5), at(2.6, -1.5));
const P = at(5, 0);
const pop = { origin: P, opacity: 0, scale: 0.3, annotated: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'file-annotate',
  title: 'Annotate File',
  category: 'documents',
  tier: 'paid',
  tags: ['annotate', 'markup', 'comment', 'review', 'notes'],
  states: ['idle', 'annotated'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: PEN, fill: 1, maskWidth: 2.6, ...pop },
    page: { d: PAGE, mask: 'm' },
    fold: { d: FOLD },
    text: { d: line(8.5, 11.5, 15.5, 11.5) },
    note: { d: flat, annotated: { d: wavy } },
    pen: { d: PEN, ...pop },
  },
  timing: {
    m: { span: 0.55, ease: 'outBack' },
    pen: { span: 0.55, ease: 'outBack' },
    note: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: { 'annotated>idle': { note: { delay: 0, span: 0.5, ease: 'inOut' }, m: { delay: 0.3, span: 0.5 }, pen: { delay: 0.3, span: 0.5 } } },
}));
