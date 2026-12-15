/** @mc-source  Slow Mode: off ↔ on — an hourglass drops onto the bubble's corner and flips, the text lines shorten. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const H = [17.75, 17.5];
const glass = polygon([14.75, 13.5], [20.75, 13.5], [14.75, 21.5], [20.75, 21.5]);

export default registerMorpCon(defineMorpCon({
  name: 'slow-mode',
  title: 'Slow Mode',
  category: 'messaging',
  tier: 'paid',
  tags: ['slow mode', 'rate limit', 'chat', 'throttle', 'moderation', 'cooldown'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    halo: { role: 'mask', d: rect(14.75, 13.5, 6, 8, 0.5), fill: 1, maskWidth: 1.8, origin: H, y: -5, opacity: 0, on: { y: 0, opacity: 1 } },
    bubble: { d: bubble, origin: [12, 10], mask: 'halo' },
    top: { d: line(7, 8, 17, 8) },
    bottom: { d: line(7, 12, 14, 12), on: { d: line(7, 12, 11, 12) } },
    glass: { d: glass, origin: H, y: -5, opacity: 0, rotate: -180, on: { y: 0, opacity: 1, rotate: 0 } },
  },
  transitions: {
    'off>on': {
      bottom: { span: 0.4 },
      halo: { delay: 0.1, span: 0.45, ease: 'out' },
      glass: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'on>off': {
      halo: { span: 0.5, ease: 'in' },
      glass: { span: 0.5, ease: 'in' },
      bottom: { delay: 0.4, span: 0.6 },
    },
  },
}));
