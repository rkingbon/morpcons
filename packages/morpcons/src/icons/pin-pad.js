/** @mc-source  PIN pad: idle → entering → accepted — keys light up one by one, then the nine keys glide into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const C = [[5.5, 12.5], [9.5, 16.5], [18.5, 7.5]];
const L1 = Math.hypot(4, 4), L2 = Math.hypot(9, 9), LT = L1 + L2;
const at = (s) => {
  const d = s * LT;
  if (d <= L1) { const k = d / L1; return [C[0][0] + 4 * k, C[0][1] + 4 * k]; }
  const k = (d - L1) / L2;
  return [C[1][0] + 9 * k, C[1][1] - 9 * k];
};
// keys in reading order; their place along the check follows the order they are pressed
const DIM = 0.35;
const keys = {};
let n = 0;
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    const x = 6 + c * 6, y = 6 + r * 6;
    const [cx, cy] = at(n / 8);
    keys[`k${n}`] = { d: circle(x, y, 1), fill: 1, origin: [x, y], entering: { opacity: DIM }, accepted: { d: circle(cx, cy, 0.3) } };
    n++;
  }
}
const seq = [0, 4, 8, 6];

export default registerMorpCon(defineMorpCon({
  name: 'pin-pad',
  title: 'PIN Pad',
  category: 'identity',
  tier: 'paid',
  tags: ['pin', 'keypad', 'passcode', 'unlock', 'code entry', 'numeric'],
  states: ['idle', 'entering', 'accepted'],
  revert: { accepted: 1700 },
  duration: 600,
  parts: keys,
  loops: {
    entering: (t) => {
      const step = Math.floor(t / 380) % seq.length;
      const p = (t % 380) / 380;
      const out = {};
      for (let i = 0; i < 9; i++) out[`k${i}`] = { opacity: 1 };
      out[`k${seq[step]}`] = { opacity: 1 / DIM, scale: 1 + 0.35 * Math.sin(p * Math.PI) };
      return out;
    },
  },
  transitions: {
    'idle>entering': Object.fromEntries(Object.keys(keys).map((k, i) => [k, { delay: i * 0.03, span: 0.6 }])),
    'entering>accepted': Object.fromEntries(Object.keys(keys).map((k, i) => [k, { delay: i * 0.03, span: 0.7, ease: 'inOut' }])),
    'accepted>idle': Object.fromEntries(Object.keys(keys).map((k, i) => [k, { delay: (8 - i) * 0.03, span: 0.7, ease: 'outBack' }])),
  },
}));
