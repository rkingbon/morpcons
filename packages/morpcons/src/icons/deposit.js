/** @mc-source  Deposit: idle ↔ deposited — the coin drops down past the arrow into the tray, which bobs as it lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const tray = 'M 3 14 L 3 18.5 A 2.5 2.5 0 0 0 5.5 21 L 18.5 21 A 2.5 2.5 0 0 0 21 18.5 L 21 14';
const cut = { mask: 'front' };

export default registerMorpCon(defineMorpCon({
  name: 'deposit',
  title: 'Deposit',
  category: 'money',
  tier: 'paid',
  tags: ['deposit', 'add funds', 'top up', 'pay in', 'save'],
  states: ['idle', 'deposited'],
  revert: { deposited: 1800 },
  duration: 620,
  parts: {
    front: { role: 'mask', d: rect(3, 16, 18, 8), fill: 1, maskWidth: 2 },
    tray: { d: tray, origin: [12, 21] },
    coin: { d: circle(12, 5.5, 3.5), ...cut, deposited: { d: circle(12, 14.5, 3.5) } },
    mark: { d: line(12, 4, 12, 7), ...cut, deposited: { d: line(12, 13, 12, 16) } },
    chev: { d: poly([9.5, 11], [12, 13.5], [14.5, 11]), deposited: { d: poly([9.5, 5], [12, 7.5], [14.5, 5]) } },
  },
  transitions: {
    'idle>deposited': {
      chev: { span: 0.8, ease: 'outBack' },
      coin: { delay: 0.1, span: 0.65, ease: 'in' }, mark: { delay: 0.1, span: 0.65, ease: 'in' },
      tray: { delay: 0.72, span: 0.28, hop: 0.8 },
    },
    'deposited>idle': { coin: { span: 0.6, ease: 'outBack' }, mark: { span: 0.6, ease: 'outBack' }, chev: { span: 0.8, ease: 'outBack' } },
  },
}));
