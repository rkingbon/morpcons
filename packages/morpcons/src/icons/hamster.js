/** @mc-source  Hamster: idle ↔ running — the wheel spins around the hamster while its little legs cycle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, line, polar } from '../shapes.js';

const C = [12, 12], R = 9.5;
// Hamster facing right, a round loaf sitting in the bottom of the wheel, with one round ear.
const body = blob([[6, 15.4], [7.6, 12.6], [11, 11.6], [14.2, 12.2], [16.4, 13.6], [18, 15.6, 0.5], [16.2, 17.4], [13, 18.8], [9, 19], [6.6, 17.8]]);
const ear = arc(13.4, 11.8, 1.4, 180, 360);
const spokes = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => line(...polar(...C, R - 2.2, a + 22.5), ...polar(...C, R, a + 22.5))).join(' ');
const SPIN = 90;

export default registerMorpCon(defineMorpCon({
  name: 'hamster',
  title: 'Hamster',
  category: 'creatures',
  tier: 'paid',
  tags: ['hamster', 'rodent', 'pet', 'wheel', 'mouse'],
  states: ['idle', 'running'],
  duration: 600,
  parts: {
    cut: { role: 'mask', d: `${body} ${ear}`, fill: 1, maskWidth: 2.4, origin: C, running: { rotate: -SPIN } },
    wheel: { d: circle(...C, R) },
    spokes: { d: spokes, mask: 'cut', origin: C, running: { rotate: SPIN } },
    ear: { d: ear },
    body: { d: body },
    eye: { d: circle(15.4, 14.6, 0.45), fill: 1 },
    legA: { d: line(9, 19, 9, 20.8), origin: [9, 19] },
    legB: { d: line(13.8, 19, 13.8, 20.8), origin: [13.8, 19] },
  },
  transitions: {
    'idle>running': {
      spokes: { span: 1, ease: 'in' },
      cut: { span: 1, ease: 'in' },
    },
    'running>idle': {
      spokes: { span: 1, ease: 'out' },
      cut: { span: 1, ease: 'out' },
    },
  },
  loops: {
    running: (t) => {
      const spin = t * 0.24;
      const s = Math.sin(t / 70) * 30;
      return { spokes: { rotate: spin }, cut: { rotate: -spin }, legA: { rotate: s }, legB: { rotate: -s } };
    },
  },
}));
