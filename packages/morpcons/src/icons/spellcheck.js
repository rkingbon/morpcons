/** @mc-source  Spellcheck: idle → checking → correct — the wavy error underline beneath "abc" straightens out, then bends into a check mark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

// underline as six quadratic segments: wavy, straight or check-shaped
const wave = (pts, ctrls) => `M ${pts[0][0]} ${pts[0][1]} ` + ctrls.map((c, i) => `Q ${c[0]} ${c[1]} ${pts[i + 1][0]} ${pts[i + 1][1]}`).join(' ');
const xs = Array.from({ length: 7 }, (_, i) => 4 + (16 / 6) * i);
const mid = (pts) => pts.slice(1).map((p, i) => [(p[0] + pts[i][0]) / 2, (p[1] + pts[i][1]) / 2]);
const flat = xs.map((x) => [x, 18]);
const WAVY = wave(flat, mid(flat).map(([x], i) => [x, i % 2 ? 20 : 16]));
const STRAIGHT = wave(flat, mid(flat));
const chk = [[6.5, 16.5], [8.25, 18], [10, 19.5], [11.75, 18.25], [13.5, 17], [15.25, 15.75], [17, 14.5]];
const CHECK = wave(chk, mid(chk));

export default registerMorpCon(defineMorpCon({
  name: 'spellcheck',
  title: 'Spellcheck',
  category: 'text',
  tier: 'paid',
  tags: ['spellcheck', 'spelling', 'typo', 'proofread', 'grammar', 'check'],
  states: ['idle', 'checking', 'correct'],
  duration: 560,
  parts: {
    a: { d: circle(5.6, 9.6, 2.1) + ' ' + line(7.7, 7, 7.7, 11.7) },
    b: { d: line(10.4, 4, 10.4, 11.7) + ' ' + circle(12.5, 9.6, 2.1) },
    c: { d: arc(18.2, 9.6, 2.1, 40, 320) },
    under: { d: WAVY, checking: { d: STRAIGHT }, correct: { d: CHECK } },
  },
  timing: { under: { ease: 'outBack' } },
  transitions: {
    'checking>correct': { under: { ease: 'outBack', pop: 0.1 } },
    'idle>correct': { under: { ease: 'outBack', pop: 0.1 } },
  },
  loops: {
    checking: (t) => ({ under: { opacity: 0.6 + 0.4 * Math.cos(t / 140) } }),
  },
}));
