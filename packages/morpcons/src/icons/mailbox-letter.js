/** @mc-source  Mailbox: empty → delivered — a letter drops into the mailbox and the flag swings up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const body = 'M 3 18 L 3 10.75 A 3.75 3.75 0 0 1 6.75 7 L 18 7 A 3 3 0 0 1 21 10 L 21 18 Z';

export default registerMorpCon(defineMorpCon({
  name: 'mailbox-letter',
  title: 'Mailbox to Delivered',
  category: 'communication',
  tier: 'paid',
  tags: ['mailbox', 'letter', 'mail', 'inbox', 'delivered', 'new message', 'post', 'received'],
  states: ['empty', 'delivered'],
  duration: 700,
  parts: {
    inside: { role: 'mask', d: body, fill: 1, maskWidth: 1.6 },
    letter: {
      d: 'M 7.5 1.5 L 14.5 1.5 L 14.5 7 L 7.5 7 Z M 7.5 1.5 L 11 4.2 L 14.5 1.5',
      mask: 'inside', origin: [11, 4], y: -7, rotate: -20, opacity: 0,
      delivered: { y: 3.2, rotate: -8, opacity: 1 },
    },
    body: { d: body },
    door: { d: 'M 6.75 7 A 3.75 3.75 0 0 1 10.5 10.75 L 10.5 18' },
    post: { d: line(15, 18, 15, 21.5) },
    flag: {
      d: poly([17.5, 14], [17.5, 9], [20.5, 9], [20.5, 11.2], [17.5, 11.2]),
      origin: [17.5, 14], rotate: -90,
      delivered: { d: poly([17.5, 14], [17.5, 2.5], [20.5, 2.5], [20.5, 4.8], [17.5, 4.8]), rotate: 0 },
    },
  },
  transitions: {
    'empty>delivered': {
      letter: { span: 0.55, ease: 'in' },
      flag: { delay: 0.45, span: 0.55, ease: 'spring' },
      body: { delay: 0.4, span: 0.4, hop: 1.2 },
    },
    'delivered>empty': {
      flag: { span: 0.5, ease: 'inOut' },
      letter: { delay: 0.25, span: 0.6, ease: 'in' },
    },
  },
}));
