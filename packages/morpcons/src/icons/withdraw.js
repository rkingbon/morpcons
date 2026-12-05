/** @mc-source  Withdraw: idle ↔ withdrawn — the coin rises up out of the tray and the arrow slides under it, pointing up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const tray = 'M 3 14 L 3 18.5 A 2.5 2.5 0 0 0 5.5 21 L 18.5 21 A 2.5 2.5 0 0 0 21 18.5 L 21 14';
const cut = { mask: 'front' };

export default registerMorpCon(defineMorpCon({
  name: 'withdraw',
  title: 'Withdraw',
  category: 'money',
  tier: 'paid',
  tags: ['withdraw', 'cash out', 'payout', 'take out', 'funds'],
  states: ['idle', 'withdrawn'],
  revert: { withdrawn: 1800 },
  duration: 620,
  parts: {
    front: { role: 'mask', d: rect(3, 16, 18, 8), fill: 1, maskWidth: 2 },
    tray: { d: tray, origin: [12, 21] },
    coin: { d: circle(12, 14.5, 3.5), ...cut, withdrawn: { d: circle(12, 5.5, 3.5) } },
    mark: { d: line(12, 13, 12, 16), ...cut, withdrawn: { d: line(12, 4, 12, 7) } },
    chev: { d: poly([9.5, 7.5], [12, 5], [14.5, 7.5]), withdrawn: { d: poly([9.5, 13.5], [12, 11], [14.5, 13.5]) } },
  },
  transitions: {
    'idle>withdrawn': { tray: { span: 0.25, hop: 0.8 }, chev: { span: 0.8, ease: 'outBack' }, coin: { delay: 0.1, span: 0.7, ease: 'outBack' }, mark: { delay: 0.1, span: 0.7, ease: 'outBack' } },
    'withdrawn>idle': { coin: { span: 0.6, ease: 'in' }, mark: { span: 0.6, ease: 'in' }, chev: { span: 0.8, ease: 'inOut' }, tray: { delay: 0.6, span: 0.3, hop: 0.6 } },
  },
}));
