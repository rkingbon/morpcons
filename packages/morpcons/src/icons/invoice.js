/** @mc-source  Invoice: draft → sent → paid — the line items fill in, the sheet hops off with a send arrow, then a check stamps on at a tilt. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'invoice',
  title: 'Invoice',
  category: 'money',
  tier: 'free',
  tags: ['invoice', 'bill', 'billing', 'payment due', 'statement'],
  states: ['draft', 'sent', 'paid'],
  revert: { paid: 1800 },
  duration: 560,
  parts: {
    sheet: { d: rect(4.5, 2.5, 15, 19, 2.5), origin: [12, 21.5] },
    head: { d: line(8, 7, 11, 7) },
    l1: { d: line(8, 12, 16, 12), draw: 0.45, sent: { draw: 1 }, paid: { draw: 1, opacity: 0 } },
    l2: { d: line(8, 16, 13.5, 16), draw: 0, sent: { draw: 1 }, paid: { draw: 1, opacity: 0 } },
    arrow: { d: 'M 14 8.5 L 16.5 6 M 14 6 L 16.5 6 L 16.5 8.5', draw: 0, sent: { draw: 1 }, paid: { draw: 0 } },
    stamp: { d: poly([8.5, 13.5], [11, 16], [15.5, 11]), origin: [12, 13.5], draw: 0, rotate: -30, scale: 1.4, sent: { draw: 0, rotate: -30, scale: 1.4 }, paid: { draw: 1, rotate: -6, scale: 1 } },
  },
  transitions: {
    'draft>sent': {
      l1: { span: 0.4, ease: 'out' }, l2: { delay: 0.2, span: 0.4, ease: 'out' },
      sheet: { delay: 0.45, span: 0.55, hop: 1.5 }, arrow: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'sent>paid': {
      arrow: { span: 0.3 }, l1: { span: 0.35 }, l2: { span: 0.35 },
      stamp: { delay: 0.3, span: 0.7, ease: 'outBack' }, sheet: { delay: 0.55, span: 0.3, pop: 0.04 },
    },
    'paid>draft': { stamp: { span: 0.4 }, l1: { delay: 0.3, span: 0.5 }, l2: { delay: 0.3, span: 0.5 } },
  },
}));
