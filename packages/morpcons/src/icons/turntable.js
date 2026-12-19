/** @mc-source  Turntable: stopped ↔ spinning — the tonearm swings onto the record and the groove starts to spin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, rect } from '../shapes.js';

const R = [10, 12];
const P = [18.5, 6];

export default registerMorpCon(defineMorpCon({
  name: 'turntable',
  title: 'Turntable',
  category: 'audio-video',
  tier: 'paid',
  tags: ['turntable', 'vinyl', 'record', 'player'],
  states: ['stopped', 'spinning'],
  duration: 620,
  parts: {
    body: { d: rect(2.5, 3.5, 19, 17, 2.5) },
    record: { d: circle(R[0], R[1], 6) },
    groove: { d: arc(R[0], R[1], 3.2, 200, 290), origin: R },
    hub: { d: circle(R[0], R[1], 0.5), fill: 1 },
    arm: { d: poly(P, [18.5, 14], [14.5, 15.5]), origin: P, rotate: -15, spinning: { rotate: 0 } },
  },
  timing: { arm: { span: 0.8, ease: 'outBack' }, groove: { delay: 0.3, span: 0.7, ease: 'inOut' } },
  transitions: { 'spinning>stopped': { arm: { span: 0.7, ease: 'inOut' } } },
  loops: {
    spinning: (t) => ({ groove: { rotate: (t / 4) % 360 } }),
  },
}));
