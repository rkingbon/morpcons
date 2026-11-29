/** @mc-source  Read receipts: sent → delivered → read — a second check slides in, then a filled badge pops behind them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const one = {
  sent: poly([5, 12.5], [9.5, 17], [19, 7.5]),
  delivered: poly([2, 12], [7, 17], [17.5, 6.5]),
  read: poly([5.5, 12], [8.5, 15], [14.5, 9]),
};
const two = {
  sent: poly([9.5, 15], [11, 16.5], [19, 8.5]),
  delivered: poly([12.5, 16], [14, 17.5], [21.5, 10]),
  read: poly([11, 14], [12, 15], [18, 9]),
};
const both = (s) => `${one[s]} ${two[s]}`;

export default registerMorpCon(defineMorpCon({
  name: 'receipts',
  title: 'Read Receipts',
  category: 'communication',
  tier: 'paid',
  tags: ['receipts', 'read', 'delivered', 'sent', 'seen', 'double check', 'message status', 'chat'],
  states: ['sent', 'delivered', 'read'],
  duration: 480,
  parts: {
    cuts: { role: 'mask', d: both('sent'), delivered: { d: both('delivered') }, read: { d: both('read') } },
    badge: {
      d: circle(12, 12, 9),
      mask: 'cuts',
      scale: 0,
      opacity: 0,
      read: { scale: 1, opacity: 1, fill: 1 },
    },
    c1: { d: one.sent, delivered: { d: one.delivered }, read: { d: one.read, opacity: 0 } },
    c2: { d: two.sent, draw: 0, delivered: { d: two.delivered, draw: 1 }, read: { d: two.read, draw: 1, opacity: 0 } },
  },
  transitions: {
    'sent>delivered': { c1: { ease: 'outBack' }, c2: { delay: 0.25, span: 0.75, ease: 'out' } },
    'delivered>read': {
      badge: { ease: 'outBack', pop: 0.12 },
      cuts: { ease: 'outBack' },
      c1: { span: 0.6, ease: 'outBack' },
      c2: { span: 0.6, ease: 'outBack' },
    },
    'read>sent': { badge: { span: 0.6 }, c2: { span: 0.6 }, c1: { delay: 0.1, span: 0.9 } },
  },
}));
