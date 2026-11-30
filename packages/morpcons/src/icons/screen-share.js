/** @mc-source  Screen share: idle ↔ sharing — the screen lights up and the arrow, cut out of it, keeps rising. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const arrow = 'M 12 13 L 12 7 M 9 10 L 12 7 L 15 10';

export default registerMorpCon(defineMorpCon({
  name: 'screen-share',
  title: 'Screen Share',
  category: 'messaging',
  tier: 'paid',
  tags: ['screen share', 'share screen', 'present', 'presentation', 'monitor', 'meeting', 'sharing', 'cast'],
  states: ['idle', 'sharing'],
  duration: 480,
  parts: {
    cut: { role: 'mask', d: arrow, maskWidth: 1, opacity: 0, sharing: { opacity: 1, y: -0.5 } },
    screen: { d: rect(2, 3, 20, 14, 2), mask: 'cut', sharing: { fill: 1 } },
    stand: { d: line(12, 17, 12, 21) },
    base: { d: line(8, 21, 16, 21) },
    arrow: { d: arrow, sharing: { opacity: 0, y: -0.5 } },
  },
  loops: {
    sharing: (t) => {
      const y = -1.5 * (0.5 - 0.5 * Math.cos(t / 280));
      return { cut: { y } };
    },
  },
  transitions: {
    'idle>sharing': { screen: { ease: 'out', pop: 0.05 }, arrow: { ease: 'in', span: 0.6 }, cut: { ease: 'out' } },
    'sharing>idle': { arrow: { delay: 0.3, span: 0.7 } },
  },
}));
