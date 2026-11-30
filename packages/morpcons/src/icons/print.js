/** @mc-source  Print: idle → printing → done — sheets feed out of the printer, then a check lands on the page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'print',
  title: 'Print',
  category: 'hardware',
  tier: 'paid',
  tags: ['print', 'printer', 'paper', 'document', 'printing', 'done', 'output'],
  states: ['idle', 'printing', 'done'],
  revert: { done: 1800 },
  duration: 480,
  parts: {
    // hides the paper above the output slot so it can feed out of the printer
    slot: { role: 'mask', d: rect(4, -4, 16, 16.5), fill: 1, maskWidth: 0 },
    body: { d: 'M 6 18 L 4 18 A 2 2 0 0 1 2 16 L 2 11 A 2 2 0 0 1 4 9 L 20 9 A 2 2 0 0 1 22 11 L 22 16 A 2 2 0 0 1 20 18 L 18 18' },
    tray: { d: 'M 6 9 L 6 3 A 1 1 0 0 1 7 2 L 17 2 A 1 1 0 0 1 18 3 L 18 9' },
    paper: { d: rect(6, 14, 12, 8, 1), mask: 'slot', printing: { y: -6 } },
    text: { d: line(9, 18, 15, 18), mask: 'slot', printing: { y: -6 }, done: { draw: 0 } },
    check: { d: poly([9.3, 17.9], [11.2, 19.7], [14.8, 16.2]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    printing: (t) => {
      const p = (t % 1100) / 1100;
      const e = 1 - Math.pow(1 - p, 2);
      const fade = Math.min(1, (1 - p) * 6, p * 12);
      return { paper: { y: 6 * e, opacity: fade }, text: { y: 6 * e, opacity: fade } };
    },
  },
  transitions: {
    'idle>printing': { paper: { span: 0.6, ease: 'in' }, text: { span: 0.6, ease: 'in' } },
    'printing>done': { paper: { ease: 'out' }, text: { span: 0.5 }, check: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.2 } },
    'done>idle': { check: { span: 0.4 }, text: { delay: 0.35, span: 0.65 } },
  },
}));
