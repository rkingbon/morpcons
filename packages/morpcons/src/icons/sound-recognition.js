/** @mc-source  Sound Recognition: listening ↔ detected — the ear's sound waves bend into a bell that rings once. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polar } from '../shapes.js';

// Ear on the left (Lucide ear, scaled 0.78 and moved).
const s = 0.78, ox = 0.6, oy = 2.4;
const X = (x) => +(x * s + ox).toFixed(3), Y = (y) => +(y * s + oy).toFixed(3), R = (r) => +(r * s).toFixed(3);
const ear = `M ${X(6)} ${Y(8.5)} A ${R(6.5)} ${R(6.5)} 0 1 1 ${X(19)} ${Y(8.5)} C ${X(19)} ${Y(14.5)} ${X(13)} ${Y(14.5)} ${X(13)} ${Y(18.5)} A ${R(3.5)} ${R(3.5)} 0 1 1 ${X(6)} ${Y(18.5)}`;
const inner = `M ${X(15)} ${Y(8.5)} A ${R(2.5)} ${R(2.5)} 0 0 0 ${X(10)} ${Y(8.5)} L ${X(10)} ${Y(9.5)} A ${R(2)} ${R(2)} 0 1 1 ${X(10)} ${Y(13.5)}`;

// Waves: two ")" arcs right of the ear. Bell: dome (5 pts) + rim (3 pts) + clapper (3 pts).
const arcPts = (cx, cy, r, a0, a1, n) => Array.from({ length: n }, (_, i) => polar(cx, cy, r, a0 + ((a1 - a0) * i) / (n - 1)));
const wOut = arcPts(11, 10, 10, -38, 38, 5);
const wIn = arcPts(11, 10, 6.6, -34, 34, 3);
const dome = [[14, 17.5], [14.6, 12.6], [17.5, 9.6], [20.4, 12.6], [21, 17.5]];
const rim = [[13.6, 17.6], [17.5, 17.6], [21.4, 17.6]];
const clapper = [[16.2, 19.8], [17.5, 20.6], [18.8, 19.8]];
const clapperIn = arcPts(11, 10, 3.6, -30, 30, 3);
const B = [17.5, 9.6];

export default registerMorpCon(defineMorpCon({
  name: 'sound-recognition',
  title: 'Sound Recognition',
  category: 'inclusive',
  tier: 'paid',
  tags: ['sound recognition', 'alerts', 'deaf', 'doorbell', 'detect', 'hearing'],
  states: ['listening', 'detected'],
  duration: 620,
  parts: {
    ear: { d: ear },
    inner: { d: inner },
    outer: { d: blob(wOut, { closed: false }), origin: B, detected: { d: blob(dome, { closed: false }) } },
    mid: { d: blob(wIn, { closed: false }), origin: B, detected: { d: blob(rim, { closed: false }) } },
    clap: { d: blob(clapperIn, { closed: false }), origin: B, opacity: 0, detected: { d: blob(clapper, { closed: false }), opacity: 1 } },
  },
  transitions: {
    'listening>detected': {
      outer: { span: 0.6, ease: 'inOut' },
      mid: { span: 0.6, ease: 'inOut' },
      clap: { delay: 0.3, span: 0.4 },
    },
    'detected>listening': { clap: { span: 0.3 } },
  },
  loops: {
    listening: (t) => {
      const p = (t / 1000) * 1.2;
      return { mid: { opacity: 0.6 + 0.4 * Math.cos(p * Math.PI * 2) }, outer: { opacity: 0.6 + 0.4 * Math.cos((p - 0.25) * Math.PI * 2) } };
    },
  },
}));
