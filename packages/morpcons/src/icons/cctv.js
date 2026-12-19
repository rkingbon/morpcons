/** @mc-source  CCTV: idle ↔ recording — the wall-mounted camera head starts panning side to side and its record dot blinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const PIV = [17, 11];
const head = { origin: PIV, rotate: 14, recording: { rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'cctv',
  title: 'CCTV',
  category: 'camera',
  tier: 'paid',
  tags: ['cctv', 'security', 'surveillance', 'camera'],
  states: ['idle', 'recording'],
  duration: 600,
  parts: {
    wall: { d: line(21, 12, 21, 19) },
    arm: { d: poly([21, 15.5], [17.5, 15.5], [16.5, 12]) },
    body: { d: rect(4, 6.5, 13, 6.5, 1.5), ...head },
    visor: { d: line(2.5, 4, 15, 4), ...head },
    dot: { d: circle(14, 9.75, 0.9), fill: 1, ...head, opacity: 0, recording: { rotate: 0, opacity: 1 } },
  },
  timing: { dot: { delay: 0.4, span: 0.4 } },
  loops: {
    recording: (t) => {
      const a = Math.sin((t / 2600) * Math.PI * 2) * 12;
      const blink = Math.floor(t / 600) % 2 ? 0.15 : 1;
      return { body: { rotate: a }, visor: { rotate: a }, dot: { rotate: a, opacity: blink } };
    },
  },
}));
