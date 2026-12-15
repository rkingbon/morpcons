/** @mc-source  Auto Reply: off ↔ on — a circular arrow sweeps around the envelope and closes with an arrowhead. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'auto-reply',
  title: 'Auto Reply',
  category: 'inbox',
  tier: 'paid',
  tags: ['auto reply', 'out of office', 'vacation responder', 'away', 'automatic', 'email'],
  states: ['off', 'on'],
  duration: 680,
  parts: {
    body: { d: rect(6.5, 8.5, 11, 8, 1.5), origin: [12, 12.5], on: { scale: 0.92 } },
    flap: { d: poly([6.5, 10], [12, 13.5], [17.5, 10]), origin: [12, 12.5], on: { scale: 0.92 } },
    ring: { d: arc(12, 12, 9.5, -60, 245), draw: 0, on: { draw: 1 } },
    head: { d: arcHead(12, 12, 9.5, 245, 2.8), origin: [12, 12], opacity: 0, on: { opacity: 1 } },
  },
  transitions: {
    'off>on': {
      body: { span: 0.4, ease: 'outBack' },
      flap: { span: 0.4, ease: 'outBack' },
      ring: { delay: 0.1, span: 0.8, ease: 'inOut' },
      head: { delay: 0.8, span: 0.2 },
    },
    'on>off': {
      ring: { span: 0.7, ease: 'inOut' },
      head: { span: 0.2 },
      body: { delay: 0.5, span: 0.5 },
      flap: { delay: 0.5, span: 0.5 },
    },
  },
}));
