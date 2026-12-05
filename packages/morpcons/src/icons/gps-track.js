/** @mc-source  GPS Track: idle ↔ recording — a record dot pops and pulses while the position marker keeps running the trail. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const PTS = [[3.5, 20], [8, 13.5], [12.5, 16.5], [16.5, 9.5]];
const SEG = PTS.slice(1).map((p, i) => Math.hypot(p[0] - PTS[i][0], p[1] - PTS[i][1]));
const TOTAL = SEG.reduce((a, b) => a + b, 0);
const at = (s) => {
  for (let i = 0; i < SEG.length; i++) {
    if (s <= SEG[i]) {
      const k = s / SEG[i];
      return [PTS[i][0] + (PTS[i + 1][0] - PTS[i][0]) * k, PTS[i][1] + (PTS[i + 1][1] - PTS[i][1]) * k];
    }
    s -= SEG[i];
  }
  return PTS[PTS.length - 1];
};
const END = PTS[PTS.length - 1];

export default registerMorpCon(defineMorpCon({
  name: 'gps-track',
  title: 'GPS Track',
  category: 'maps',
  tier: 'paid',
  tags: ['track', 'recording', 'path', 'trail', 'activity'],
  states: ['idle', 'recording'],
  duration: 520,
  parts: {
    trail: { d: poly(...PTS) },
    pos: { d: circle(END[0], END[1], 2.4), fill: 1, origin: END },
    rec: { d: circle(19.5, 4.5, 2), fill: 1, origin: [19.5, 4.5], opacity: 0, scale: 0, recording: { opacity: 1, scale: 1 } },
  },
  loops: {
    recording: (t) => {
      const p = (t % 2600) / 2600;
      const [x, y] = at(p * TOTAL);
      return {
        pos: { x: x - END[0], y: y - END[1], scale: 0.75 },
        rec: { opacity: 0.55 + 0.45 * Math.cos(t / 260) },
      };
    },
  },
  transitions: {
    'idle>recording': { rec: { span: 0.6, ease: 'outBack' } },
    'recording>idle': { rec: { span: 0.5 }, pos: { span: 0.6, ease: 'outBack' } },
  },
}));
