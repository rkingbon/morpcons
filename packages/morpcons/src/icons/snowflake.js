/** @mc-source  Snowflake: idle ↔ spinning — the six-armed flake turns a sixth and its branch tips flare out and twinkle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polar } from '../shapes.js';

const arm = (a) => { const [x1, y1] = polar(12, 12, 9.5, a); const [x2, y2] = polar(12, 12, 9.5, a + 180); return line(x1, y1, x2, y2); };
// branch V on the arm at angle a, apex at radius r, wing length w, opening angle s
const vee = (a, r, w, s) => {
  const apex = polar(12, 12, r, a);
  const back = (da) => { const t = ((a + da) * Math.PI) / 180; return [apex[0] + Math.cos(t) * w, apex[1] + Math.sin(t) * w]; };
  return poly(back(-s), apex, back(s));
};

const parts = {};
for (let i = 0; i < 3; i++) parts[`arm${i}`] = { d: arm(-90 + i * 60) };
for (let i = 0; i < 6; i++) {
  const a = -90 + i * 60;
  parts[`v${i}`] = { d: vee(a, 5.5, 3, 42), spinning: { d: vee(a, 6.2, 2.8, 55) } };
}
const vees = Object.keys(parts).filter((k) => k[0] === 'v');
const all = Object.keys(parts);

export default registerMorpCon(defineMorpCon({
  name: 'snowflake',
  title: 'Snowflake',
  category: 'sky',
  tier: 'paid',
  tags: ['snowflake', 'winter', 'freeze', 'cold', 'frost'],
  states: ['idle', 'spinning'],
  duration: 650,
  parts,
  timing: Object.fromEntries(all.map((k) => [k, { ease: 'inOut' }])),
  transitions: {
    'idle>spinning': Object.fromEntries(vees.map((k, i) => [k, { delay: i * 0.04, span: 0.8, ease: 'outBack' }])),
  },
  loops: {
    spinning: (t) => Object.fromEntries(all.map((k) => [k, { rotate: t * 0.025 }])),
  },
}));
