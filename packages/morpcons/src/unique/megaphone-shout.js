/** @mc-source  Megaphone: quiet → announce — the lowered megaphone lifts, its mouth flares open and sound bursts out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Megaphone pointing right: handle block on the left, cone flaring to the mouth. 6 points clockwise.
const cone = (mouthX, top, bottom) => [
  [3.5, 9.5, 0.3], [8, 9.5, 0], [mouthX, top, 0.3], [mouthX, bottom, 0.3], [8, 14.5, 0], [3.5, 14.5, 0.3],
];
const O = [6, 12];
const rest = { rotate: 14 };

export default registerMorpCon(defineMorpCon({
  name: 'megaphone-shout',
  title: 'Megaphone to Announcement',
  category: 'communication',
  tier: 'paid',
  tags: ['megaphone', 'announce', 'announcement', 'shout', 'broadcast', 'marketing', 'promote', 'loud', 'news'],
  states: ['quiet', 'announce'],
  duration: 620,
  parts: {
    body: { d: blob(cone(15, 8, 16)), origin: O, ...rest, announce: { d: blob(cone(17, 4.5, 19.5)), rotate: 0 } },
    joint: { d: line(8, 9.5, 8, 14.5), origin: O, ...rest, announce: { rotate: 0 } },
    handle: { d: line(10.4, 15.2, 11.4, 18.6), origin: O, ...rest, announce: { d: line(10.4, 16, 11.4, 19.6), rotate: 0 } },
    shout0: { d: line(19.6, 8.6, 21.4, 7), draw: 0, announce: { draw: 1 } },
    shout1: { d: line(19.8, 12, 21.8, 12), draw: 0, announce: { draw: 1 } },
    shout2: { d: line(19.6, 15.4, 21.4, 17), draw: 0, announce: { draw: 1 } },
  },
  transitions: {
    'quiet>announce': {
      body: { span: 0.65, ease: 'spring' },
      joint: { span: 0.65, ease: 'spring' },
      handle: { span: 0.65, ease: 'spring' },
      shout0: { delay: 0.5, span: 0.4, ease: 'out', flash: 1 },
      shout1: { delay: 0.45, span: 0.4, ease: 'out', flash: 1 },
      shout2: { delay: 0.55, span: 0.4, ease: 'out', flash: 1 },
    },
    'announce>quiet': {
      shout0: { span: 0.25 }, shout1: { span: 0.25 }, shout2: { span: 0.25 },
      body: { delay: 0.15, span: 0.8, ease: 'inOut' },
      joint: { delay: 0.15, span: 0.8, ease: 'inOut' },
      handle: { delay: 0.15, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    announce: (t) => Object.fromEntries([1, 0, 2].map((i, k) => [`shout${i}`, { opacity: 0.7 + 0.3 * Math.cos(t / 200 - k * 0.8), x: Math.max(0, Math.sin(t / 200 - k * 0.8)) * 0.4 }])),
  },
}));
