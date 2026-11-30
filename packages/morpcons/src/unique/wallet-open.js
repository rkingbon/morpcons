/** @mc-source  Wallet: closed → open — the flap swings up off the front and a bill pops out of the pocket. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, rect } from '../shapes.js';

// A bill as 4 soft corners, centred at (cx, cy), tilted by deg.
const billPts = (cx, cy, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [[-5.2, -4.2], [5.2, -4.2], [5.2, 4.2], [-5.2, 4.2]].map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c, 0.25]);
};

const pocket = rect(3, 9, 18, 11.5, 2.2);
const billDown = blob(billPts(12, 15.6, 0));
const billUp = blob(billPts(12.6, 6.4, -10));
// The flap hangs from the top edge (y 9): folded down over the front, or swung up behind.
const flapDown = [[3, 9.4, 0], [3, 13, 0.6], [6, 14.6, 0], [18, 14.6, 0], [21, 13, 0.6], [21, 9.4, 0]];
const flapUp = [[3, 9.4, 0], [3, 7, 0.6], [6, 5.6, 0], [18, 5.6, 0], [21, 7, 0.6], [21, 9.4, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'wallet-open',
  title: 'Wallet Open',
  category: 'commerce',
  tier: 'paid',
  tags: ['wallet', 'money', 'cash', 'payment', 'pay', 'open', 'finance', 'purse'],
  states: ['closed', 'open'],
  duration: 660,
  parts: {
    // The wallet's front hides the bill; the bill hides the raised flap behind it.
    pocketMask: { role: 'mask', d: pocket, fill: 1, maskWidth: 2 },
    billMask: { role: 'mask', d: billDown, fill: 1, maskWidth: 2, open: { d: billUp } },
    flap: { d: blob(flapDown, { closed: false }), mask: 'billMask', open: { d: blob(flapUp, { closed: false }) } },
    bill: { d: billDown, mask: 'pocketMask', open: { d: billUp } },
    billMark: { d: circle(12, 15.6, 1.4), mask: 'pocketMask', open: { d: circle(12.7, 6.5, 1.4) } },
    body: { d: pocket },
    clasp: { d: circle(12, 14.6, 1.1), fill: 1, origin: [12, 14.6], open: { scale: 0 } },
  },
  transitions: {
    'closed>open': {
      clasp: { span: 0.25 },
      flap: { delay: 0.1, span: 0.55, ease: 'inOut' },
      billMask: { delay: 0.4, span: 0.6, ease: 'outBack' },
      bill: { delay: 0.4, span: 0.6, ease: 'outBack' },
      billMark: { delay: 0.4, span: 0.6, ease: 'outBack', pop: 0.35 },
    },
    'open>closed': {
      billMask: { span: 0.45, ease: 'in' },
      bill: { span: 0.45, ease: 'in' },
      billMark: { span: 0.45, ease: 'in' },
      flap: { delay: 0.3, span: 0.5, ease: 'inOut' },
      clasp: { delay: 0.75, span: 0.25, ease: 'outBack' },
    },
  },
}));
