/** @mc-source  Bank Statement: idle ↔ downloaded — the rows fill in, then the sheet sinks into the tray behind an arrow mark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const tray = 'M 3 14 L 3 18.5 A 2.5 2.5 0 0 0 5.5 21 L 18.5 21 A 2.5 2.5 0 0 0 21 18.5 L 21 14';
const cut = { mask: 'front' };
const down = (d, k) => ({ d, downloaded: { d: k } });

export default registerMorpCon(defineMorpCon({
  name: 'statement',
  title: 'Bank Statement',
  category: 'money',
  tier: 'paid',
  tags: ['statement', 'transactions', 'history', 'account', 'export'],
  states: ['idle', 'downloaded'],
  revert: { downloaded: 1800 },
  duration: 640,
  parts: {
    // The tray's front hides whatever sinks into it.
    front: { role: 'mask', d: rect(3, 16, 18, 8), fill: 1, maskWidth: 2 },
    tray: { d: tray, origin: [12, 21] },
    sheet: { ...down(rect(6.5, 2.5, 11, 11, 1.5), rect(6.5, 7.5, 11, 11, 1.5)), ...cut },
    r1: { ...down(line(9, 6, 15, 6), line(9, 11, 15, 11)), ...cut },
    r2: { d: line(9, 9.5, 13, 9.5), draw: 0, ...cut, downloaded: { d: line(9, 14.5, 13, 14.5), draw: 1 } },
  },
  transitions: {
    'idle>downloaded': {
      r2: { span: 0.75, ease: 'inOut' },
      sheet: { delay: 0.3, span: 0.7, ease: 'inOut' }, r1: { delay: 0.3, span: 0.7, ease: 'inOut' },
      tray: { delay: 0.75, span: 0.25, hop: 0.8 },
    },
    'downloaded>idle': { sheet: { span: 0.7, ease: 'outBack' }, r1: { span: 0.7, ease: 'outBack' }, r2: { span: 0.7 } },
  },
}));
