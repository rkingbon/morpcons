/** @mc-source  Disappearing Messages: off ↔ on — the text lines swing into timer hands while the top-left of the bubble dissolves into dots. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

// Round bubble drawn from the tail so its last stretch (top → left side) is the one that dissolves.
const bubble = 'M 4 16.1 L 2 22 L 7.9 20 A 9 9 0 1 0 4 16.1';
const dots = {};
[-118, -147, -176].forEach((a, i) => {
  const [x, y] = polar(12, 12, 9, a);
  dots[`dot${i}`] = { d: circle(x, y, 1), fill: 1, origin: [x, y], scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'disappearing',
  title: 'Disappearing Messages',
  category: 'messaging',
  tier: 'paid',
  tags: ['disappearing messages', 'ephemeral', 'self destruct', 'timer', 'privacy', 'chat'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    bubble: { d: bubble, on: { draw: 0.715 } },
    ...dots,
    top: { d: line(8, 9.5, 16, 9.5), on: { d: line(12, 7, 12, 12) } },
    bottom: { d: line(8, 13.5, 13, 13.5), on: { d: line(12, 12, 15, 13.5) } },
  },
  transitions: {
    'off>on': {
      bubble: { span: 0.5, ease: 'inOut' },
      dot0: { delay: 0.25, span: 0.45, ease: 'outBack' }, dot1: { delay: 0.35, span: 0.45, ease: 'outBack' }, dot2: { delay: 0.45, span: 0.45, ease: 'outBack' },
      top: { span: 0.7, ease: 'outBack' }, bottom: { delay: 0.1, span: 0.7, ease: 'outBack' },
    },
    'on>off': {
      dot2: { span: 0.35 }, dot1: { delay: 0.08, span: 0.35 }, dot0: { delay: 0.16, span: 0.35 },
      bubble: { delay: 0.2, span: 0.6 },
      top: { delay: 0.2, span: 0.7, ease: 'outBack' }, bottom: { delay: 0.25, span: 0.7, ease: 'outBack' },
    },
  },
  loops: {
    on: (t) => Object.fromEntries(Object.keys(dots).map((k, i) => [k, { opacity: 0.55 + 0.45 * Math.cos(t / 300 - i * 0.9) }])),
  },
}));
