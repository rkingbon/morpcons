/** @mc-source  Bounced Email: sent ↔ bounced — the envelope pressed against the wall springs back, tilting, and an x marks the hit. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const fly = { origin: [9, 12.5], x: 5, bounced: { x: 0, rotate: -10 } };
const mark = { draw: 0, bounced: { draw: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-bounce',
  title: 'Bounced Email',
  category: 'inbox',
  tier: 'paid',
  tags: ['bounce', 'undeliverable', 'failed delivery', 'returned', 'email', 'error'],
  states: ['sent', 'bounced'],
  duration: 600,
  parts: {
    wall: { d: line(21, 4, 21, 20) },
    body: { d: rect(3, 8, 12, 9, 1.5), ...fly },
    flap: { d: poly([3, 9.5], [9, 13.5], [15, 9.5]), ...fly },
    x1: { d: line(16, 3, 18.5, 5.5), ...mark },
    x2: { d: line(18.5, 3, 16, 5.5), ...mark },
  },
  transitions: {
    'sent>bounced': {
      body: { span: 0.8, ease: 'outBack' },
      flap: { span: 0.8, ease: 'outBack' },
      x1: { delay: 0.3, span: 0.35, ease: 'out' },
      x2: { delay: 0.45, span: 0.35, ease: 'out' },
    },
  },
}));
