/** @mc-source  SOS: idle ↔ sending — the S O S letters flash in sequence while signal arcs ripple out above them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// letter S in a 5 × 8 box at (x, y)
const S = (x, y) =>
  `M ${f(x + 4.8)} ${f(y + 1.3)} C ${f(x + 4)} ${f(y - 0.2)} ${f(x + 0.2)} ${f(y - 0.3)} ${f(x + 0.2)} ${f(y + 2.1)} ` +
  `C ${f(x + 0.2)} ${f(y + 4.1)} ${f(x + 4.8)} ${f(y + 3.6)} ${f(x + 4.8)} ${f(y + 5.9)} ` +
  `C ${f(x + 4.8)} ${f(y + 8.3)} ${f(x + 0.8)} ${f(y + 8.3)} ${f(x + 0.1)} ${f(y + 6.8)}`;
const Y = 12;
const A = [12, 12];
const wave = { origin: A, opacity: 0, scale: 0.6, sending: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'sos',
  title: 'SOS',
  category: 'alerts',
  tier: 'free',
  tags: ['sos', 'emergency', 'help', 'distress', 'panic', 'rescue'],
  states: ['idle', 'sending'],
  duration: 560,
  parts: {
    s1: { d: S(2.4, Y) },
    o: { d: rect(9.5, Y, 5, 8, 2.5) },
    s2: { d: S(16.6, Y) },
    near: { d: arc(A[0], A[1], 4.5, 225, 315), ...wave },
    far: { d: arc(A[0], A[1], 8.5, 220, 320), ...wave },
  },
  loops: {
    sending: (t) => {
      const ph = (t / 1400) % 1;
      const lit = (a, b) => ({ opacity: ph >= a && ph < b ? 1 : 0.35 });
      const rip = (off) => ({ opacity: 0.2 + 0.8 * Math.max(0, Math.sin(((t / 900) - off) * Math.PI * 2)) });
      return { s1: lit(0, 0.33), o: lit(0.33, 0.66), s2: lit(0.66, 1), near: rip(0), far: rip(0.25) };
    },
  },
  timing: {
    near: { span: 0.6, ease: 'outBack' },
    far: { delay: 0.2, span: 0.6, ease: 'outBack' },
  },
  transitions: { 'idle>sending': { s1: { pop: 0.15, span: 0.5 }, o: { pop: 0.15, delay: 0.15, span: 0.5 }, s2: { pop: 0.15, delay: 0.3, span: 0.5 } } },
}));
