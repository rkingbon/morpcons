/** @mc-source  Code ↔ Preview — the brackets bend into an eye and the slash curls into its pupil. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Straight segment written as a cubic so it can bend into a curve.
const seg = (a, b) => `C ${f(a[0] + (b[0] - a[0]) / 3)} ${f(a[1] + (b[1] - a[1]) / 3)} ${f(a[0] + (2 * (b[0] - a[0])) / 3)} ${f(a[1] + (2 * (b[1] - a[1])) / 3)} ${b[0]} ${b[1]}`;
const chevron = (a, b, c) => `M ${a[0]} ${a[1]} ${seg(a, b)} ${seg(b, c)}`;

// Slash as a 4-cubic loop collapsed onto a line; pupil as a 4-cubic circle.
const at = (s) => [f(14 - 4 * s), f(5 + 14 * s)];
const slashD = (() => {
  const ss = [0, 0.5, 1, 0.5, 0];
  let d = `M ${at(0).join(' ')}`;
  for (let i = 0; i < 4; i++) {
    const a = ss[i];
    const b = ss[i + 1];
    d += ` C ${at(a + (b - a) / 3).join(' ')} ${at(a + (2 * (b - a)) / 3).join(' ')} ${at(b).join(' ')}`;
  }
  return d;
})();
const k = 1.657;
const pupil = `M 15 12 C 15 ${12 + k} ${12 + k} 15 12 15 C ${12 - k} 15 9 ${12 + k} 9 12 C 9 ${12 - k} ${12 - k} 9 12 9 C ${12 + k} 9 15 ${12 - k} 15 12`;

export default registerMorpCon(defineMorpCon({
  name: 'code',
  title: 'Code / Preview',
  category: 'developer',
  tier: 'paid',
  tags: ['code', 'preview', 'source', 'html', 'developer', 'view', 'eye', 'brackets'],
  states: ['code', 'preview'],
  duration: 560,
  parts: {
    left: {
      d: chevron([8, 7], [3, 12], [8, 17]),
      preview: { d: 'M 12 5 C 8.1 5 4.8 7.4 2.5 12 C 4.8 16.6 8.1 19 12 19' },
    },
    right: {
      d: chevron([16, 7], [21, 12], [16, 17]),
      preview: { d: 'M 12 5 C 15.9 5 19.2 7.4 21.5 12 C 19.2 16.6 15.9 19 12 19' },
    },
    slash: { d: slashD, preview: { d: pupil } },
  },
  timing: { left: { ease: 'inOut' }, right: { ease: 'inOut' }, slash: { delay: 0.1, span: 0.9, ease: 'inOut' } },
}));
