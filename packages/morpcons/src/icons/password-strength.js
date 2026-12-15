/** @mc-source  Password strength: weak → medium → strong — the meter bars under the asterisks fill one, two, then all three. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const f = (v) => Math.round(v * 1000) / 1000;
const segs = (...s) => s.map(([a, b, c, d]) => `M ${f(a)} ${f(b)} L ${f(c)} ${f(d)}`).join(' ');
const star = (x, y, r) => {
  const dx = r * 0.866, dy = r * 0.5;
  return segs([x, y - r, x, y + r], [x - dx, y - dy, x + dx, y + dy], [x - dx, y + dy, x + dx, y - dy]);
};
const xs = [5, 12, 19];
const bars = [[4, 7.5], [10.25, 13.75], [16.5, 20]];
const lit = { weak: [1, 0, 0], medium: [1, 1, 0], strong: [1, 1, 1] };
const TRACK = 0.25;

const parts = {};
xs.forEach((x, i) => { parts[`s${i}`] = { d: star(x, 9.5, 2.5), origin: [x, 9.5] }; });
bars.forEach(([a, b], i) => {
  parts[`t${i}`] = { d: line(a, 17, b, 17), opacity: TRACK };
  const p = { d: line(a, 17, b, 17) };
  for (const s of ['weak', 'medium', 'strong']) p[s] = { draw: lit[s][i] };
  parts[`b${i}`] = p;
});

export default registerMorpCon(defineMorpCon({
  name: 'password-strength',
  title: 'Password Strength',
  category: 'identity',
  tier: 'paid',
  tags: ['password strength', 'meter', 'weak', 'strong', 'security', 'signup'],
  states: ['weak', 'medium', 'strong'],
  duration: 520,
  parts,
  timing: { b0: { ease: 'out' }, b1: { ease: 'out' }, b2: { ease: 'out' } },
  transitions: {
    'weak>medium': { b1: { span: 0.7, ease: 'out' } },
    'medium>strong': {
      b2: { span: 0.6, ease: 'out' },
      s0: { delay: 0.45, span: 0.4, pop: 0.06 },
      s1: { delay: 0.52, span: 0.4, pop: 0.06 },
      s2: { delay: 0.59, span: 0.4, pop: 0.06 },
    },
    'strong>weak': { b2: { span: 0.5, ease: 'in' }, b1: { delay: 0.25, span: 0.5, ease: 'in' } },
  },
}));
