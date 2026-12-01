/** @mc-source  Ladybug: closed ↔ flying — the spotted shell splits and lifts open while thin wings unfold beneath. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, poly } from '../shapes.js';

const CX = 12, CY = 14, R = 7;
const HINGE = [12, 7.6];
const left = `M ${CX} ${CY - R} A ${R} ${R} 0 0 0 ${CX} ${CY + R} Z`;
const right = `M ${CX} ${CY - R} A ${R} ${R} 0 0 1 ${CX} ${CY + R} Z`;
const OPEN = 32;
const oval = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, 0, rx, ry, 8).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]));
};
// Wings fold to nothing under the shell, then unfold down and out.
const wing = (side, open) => (open ? oval(12 + side * 3.4, 15.4, 2, 5.6, side * -24) : oval(12 + side * 0.8, 13, 0.4, 1, 0));

export default registerMorpCon(defineMorpCon({
  name: 'ladybug',
  title: 'Ladybug',
  category: 'creatures',
  tier: 'paid',
  tags: ['ladybug', 'ladybird', 'insect', 'bug', 'luck'],
  states: ['closed', 'flying'],
  duration: 620,
  parts: {
    coverL: { role: 'mask', d: left, fill: 1, maskWidth: 2, origin: HINGE, flying: { rotate: OPEN } },
    coverR: { role: 'mask', d: right, fill: 1, maskWidth: 2, origin: HINGE, flying: { rotate: -OPEN } },
    wingL: { d: wing(-1, false), mask: 'coverL', opacity: 0, flying: { d: wing(-1, true), opacity: 1 } },
    wingR: { d: wing(1, false), mask: 'coverR', opacity: 0, flying: { d: wing(1, true), opacity: 1 } },
    head: { d: `M 9 7.4 A 3 3 0 0 1 15 7.4`, flying: { d: `M 9 6.4 A 3 3 0 0 1 15 6.4` } },
    antennae: { d: `${poly([10.4, 4.8], [9, 2.6])} ${poly([13.6, 4.8], [15, 2.6])}`, flying: { d: `${poly([10.4, 3.8], [8.6, 2])} ${poly([13.6, 3.8], [15.4, 2])}` } },
    shellL: { d: left, origin: HINGE, flying: { rotate: OPEN } },
    shellR: { d: right, origin: HINGE, flying: { rotate: -OPEN } },
    spotsL: { d: `${circle(9, 11.6, 0.6)} ${circle(8.6, 16.4, 0.6)}`, fill: 1, origin: HINGE, flying: { rotate: OPEN } },
    spotsR: { d: `${circle(15, 11.6, 0.6)} ${circle(15.4, 16.4, 0.6)}`, fill: 1, origin: HINGE, flying: { rotate: -OPEN } },
  },
  transitions: {
    'closed>flying': {
      shellL: { span: 0.6, ease: 'outBack' },
      shellR: { span: 0.6, ease: 'outBack' },
      spotsL: { span: 0.6, ease: 'outBack' },
      spotsR: { span: 0.6, ease: 'outBack' },
      wingL: { delay: 0.3, span: 0.7, ease: 'outBack' },
      wingR: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'flying>closed': {
      wingL: { span: 0.45 },
      wingR: { span: 0.45 },
      shellL: { delay: 0.3, span: 0.7, ease: 'out' },
      shellR: { delay: 0.3, span: 0.7, ease: 'out' },
      spotsL: { delay: 0.3, span: 0.7, ease: 'out' },
      spotsR: { delay: 0.3, span: 0.7, ease: 'out' },
    },
  },
  loops: {
    flying: (t) => {
      const f = Math.sin(t / 45) * 5;
      return { wingL: { rotate: f }, wingR: { rotate: -f } };
    },
  },
}));
