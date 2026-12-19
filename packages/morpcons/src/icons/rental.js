/** @mc-source  Rental: available ↔ rented — the key swings on its string and the tag flips over to show a clock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// Horizontal squash around the tag's centre line x = 16.5 — the edge-on half of a flip.
const E = 0.04;
const X = (x, s) => 16.5 + (x - 16.5) * s;
const tag = (s) => rect(X(12, s), 9, 9 * s, 12, 2 * s + 0.01);
const ln = (x1, y1, x2, y2, s) => line(X(x1, s), y1, X(x2, s), y2);

const front = (d) => ({ d: d(1), rented: { d: d(E), opacity: 0 } });
const back = (d) => ({ d: d(E), opacity: 0, rented: { d: d(1), opacity: 1 } });
const out = { span: 0.45, ease: 'in' };
const inn = { delay: 0.45, span: 0.55, ease: 'out' };
const K = [6, 4];

export default registerMorpCon(defineMorpCon({
  name: 'rental',
  title: 'Rental',
  category: 'retail',
  tier: 'paid',
  tags: ['rent', 'rental', 'hire', 'lease', 'borrow'],
  states: ['available', 'rented'],
  duration: 800,
  parts: {
    string: { d: 'M 6 7.5 C 6 3 16.5 2 16.5 9' },
    keyHead: { d: circle(6, 9.8, 2.3), origin: K },
    keyShaft: { d: 'M 6 12.1 L 6 21 L 8.5 21 M 6 17.5 L 8 17.5', origin: K },
    fTag: front(tag),
    fL1: front((s) => ln(14.5, 13.5, 18.5, 13.5, s)),
    fL2: front((s) => ln(14.5, 16.5, 17.5, 16.5, s)),
    bTag: back(tag),
    bFace: back((s) => `M ${X(16.5, s)} 12.3 A ${2.8 * s + 0.01} 2.8 0 0 1 ${X(16.5, s)} 17.9 A ${2.8 * s + 0.01} 2.8 0 0 1 ${X(16.5, s)} 12.3 Z`),
    bHands: back((s) => poly([X(16.5, s), 13.6], [X(16.5, s), 15.1], [X(17.6, s), 15.8])),
  },
  transitions: {
    'available>rented': {
      keyHead: { wiggle: 14 }, keyShaft: { wiggle: 14 },
      fTag: out, fL1: out, fL2: out, bTag: inn, bFace: inn, bHands: inn,
    },
    'rented>available': {
      keyHead: { wiggle: 14 }, keyShaft: { wiggle: 14 },
      bTag: out, bFace: out, bHands: out, fTag: inn, fL1: inn, fL2: inn,
    },
  },
}));
