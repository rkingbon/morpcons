/** @mc-source  Arcade Machine: idle ↔ playing — the cabinet screen lights up and pixel dots march across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const pixels = circle(10, 7.8, 0.45) + ' ' + circle(13, 6.6, 0.45);

export default registerMorpCon(defineMorpCon({
  name: 'arcade-machine',
  title: 'Arcade Machine',
  category: 'games',
  tier: 'paid',
  tags: ['arcade', 'machine', 'cabinet', 'retro', 'coin'],
  states: ['idle', 'playing'],
  duration: 520,
  parts: {
    pix: { role: 'mask', d: pixels, fill: 1, maskWidth: 0.55, opacity: 0, playing: { opacity: 1 } },
    cabinet: { d: polygon([6, 2], [18, 2], [18, 12], [19.5, 15], [19.5, 22], [4.5, 22], [4.5, 15], [6, 12]) },
    panel: { d: line(4.5, 15, 19.5, 15) },
    screen: { d: rect(8.5, 4.5, 7, 5.5, 1), mask: 'pix', playing: { fill: 1 } },
    knob: { d: circle(9, 12.6, 0.8), fill: 1 },
    btn: { d: circle(14.5, 12.6, 0.8), fill: 1 },
    slot: { d: line(11, 18.5, 13, 18.5) },
  },
  transitions: {
    'idle>playing': { screen: { span: 0.6, ease: 'out', pop: 0.08 }, pix: { delay: 0.4, span: 0.6 } },
    'playing>idle': { pix: { span: 0.3 }, screen: { delay: 0.1, span: 0.7 } },
  },
  loops: {
    playing: (t) => {
      const s = Math.floor(t / 260) % 4; // stepped, pixel-like motion
      return { pix: { x: [0, 1, 2, 1][s], y: [0, 0.6, 0, -0.6][s] * 0.6 } };
    },
  },
}));
