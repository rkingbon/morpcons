/** @mc-source  Inbox: empty ↔ new — a letter drops into the tray and a badge pops on the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const B = [19.5, 4.5];

export default registerMorpCon(defineMorpCon({
  name: 'inbox',
  title: 'Inbox',
  category: 'communication',
  tier: 'paid',
  tags: ['inbox', 'mail', 'new message', 'tray', 'unread', 'notification', 'badge', 'email'],
  states: ['empty', 'new'],
  duration: 600,
  parts: {
    halo: { role: 'mask', d: circle(B[0], B[1], 1.8), fill: 1, maskWidth: 2.4, origin: B, scale: 0, new: { scale: 1 } },
    tray: {
      d: 'M 5.45 5.11 L 2 12 L 2 18 A 2 2 0 0 0 4 20 L 20 20 A 2 2 0 0 0 22 18 L 22 12 L 18.55 5.11 A 2 2 0 0 0 16.76 4 L 7.24 4 A 2 2 0 0 0 5.45 5.11 Z',
      mask: 'halo',
    },
    well: { d: poly([2, 12], [8, 12], [10, 15], [14, 15], [16, 12], [22, 12]), origin: [12, 13] },
    letter: { d: 'M 8.5 11 L 8.5 7.5 L 15.5 7.5 L 15.5 11', y: -5, opacity: 0, new: { y: 0, opacity: 1 } },
    badge: { d: circle(B[0], B[1], 1.8), fill: 1, origin: B, scale: 0, new: { scale: 1 } },
  },
  transitions: {
    'empty>new': {
      letter: { span: 0.55, ease: 'out' },
      well: { delay: 0.45, span: 0.4, hop: -1 },
      tray: { delay: 0.45, span: 0.4, hop: -0.6 },
      badge: { delay: 0.55, span: 0.45, ease: 'outBack' },
      halo: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'new>empty': {
      badge: { span: 0.4 },
      halo: { span: 0.4 },
      letter: { delay: 0.2, span: 0.6, ease: 'in' },
    },
  },
}));
