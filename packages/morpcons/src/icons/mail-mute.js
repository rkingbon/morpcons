/** @mc-source  Mute Thread: unmuted ↔ muted — a small bell drops onto the envelope's corner and a slash strikes through it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const drop = { opacity: 0, y: -5, muted: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-mute',
  title: 'Mute Thread',
  category: 'inbox',
  tier: 'paid',
  tags: ['mute thread', 'ignore', 'silence', 'email', 'conversation', 'quiet'],
  states: ['unmuted', 'muted'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: circle(18, 17, 4.4), fill: 1, maskWidth: 2.2, ...drop },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    bell: { d: 'M 14.5 19 L 21.5 19 M 15.5 19 L 15.5 16 A 2.5 2.5 0 0 1 20.5 16 L 20.5 19', ...drop },
    clapper: { d: line(17.3, 21, 18.7, 21), ...drop },
    slash: { d: line(14.5, 13.5, 21.5, 20.5), draw: 0, muted: { draw: 1 } },
  },
  transitions: {
    'unmuted>muted': {
      m: { span: 0.55, ease: 'outBack' },
      bell: { span: 0.55, ease: 'outBack' },
      clapper: { span: 0.55, ease: 'outBack' },
      slash: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'muted>unmuted': {
      slash: { span: 0.35 },
      m: { delay: 0.25, span: 0.6 },
      bell: { delay: 0.25, span: 0.6 },
      clapper: { delay: 0.25, span: 0.6 },
    },
  },
}));
