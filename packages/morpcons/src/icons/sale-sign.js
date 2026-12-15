/** @mc-source  Sale Sign: idle ↔ on-sale — the hanging sign swings on its strings and the board flips over to its percent side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// Horizontal squash around x = 12 — the edge-on half of a flip.
const E = 0.04;
const X = (x, s) => 12 + (x - 12) * s;
const board = (s) => rect(X(3, s), 11, 18 * s, 9, 2);
const ln = (x1, y1, x2, y2, s) => line(X(x1, s), y1, X(x2, s), y2);
const dot = (cx, cy, r, s) => circle(X(cx, s), cy, r * s);

const P = [12, 3];
const front = (d) => ({ d: d(1), origin: P, 'on-sale': { d: d(E), opacity: 0 } });
const back = (d) => ({ d: d(E), origin: P, opacity: 0, 'on-sale': { d: d(1), opacity: 1 } });

const out = { span: 0.45, ease: 'in', wiggle: 9 };
const inn = { delay: 0.45, span: 0.55, ease: 'out', wiggle: 9 };
const FRONT = ['fBoard', 'fL1', 'fL2'];
const BACK = ['bBoard', 'bSlash', 'bA', 'bB'];
const flip = (a, b) => ({
  hook: { wiggle: 9 }, strings: { wiggle: 9 },
  ...Object.fromEntries(a.map((k) => [k, out])),
  ...Object.fromEntries(b.map((k) => [k, inn])),
});

export default registerMorpCon(defineMorpCon({
  name: 'sale-sign',
  title: 'Sale Sign',
  category: 'retail',
  tier: 'paid',
  tags: ['sale', 'sign', 'clearance', 'promotion', 'shop'],
  states: ['idle', 'on-sale'],
  duration: 800,
  parts: {
    hook: { d: circle(12, 3, 0.9), origin: P },
    strings: { d: poly([4.5, 11], [12, 4], [19.5, 11]), origin: P },
    fBoard: front(board),
    fL1: front((s) => ln(7, 14.5, 17, 14.5, s)),
    fL2: front((s) => ln(7, 17, 13, 17, s)),
    bBoard: back(board),
    bSlash: back((s) => ln(15.5, 13.3, 8.5, 17.7, s)),
    bA: back((s) => dot(9, 13.8, 1, s)),
    bB: back((s) => dot(15, 17.2, 1, s)),
  },
  transitions: {
    'idle>on-sale': flip(FRONT, BACK),
    'on-sale>idle': flip(BACK, FRONT),
  },
}));
