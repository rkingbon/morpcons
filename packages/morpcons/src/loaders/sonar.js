/** @mc-source  Sonar: a dot sends arcs travelling out to the right, each growing and fading in turn. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc, circle } from '../shapes.js';

const CX = 5;
const CY = 12;
const N = 3;
const outQuad = (t) => 1 - (1 - t) * (1 - t);
const TAU = 2 * Math.PI;

// Arc of radius r opening to the right; it narrows as it grows so it stays inside the box.
function wave(r) {
  const half = Math.min(52, (Math.asin(Math.min(1, 8 / r)) * 180) / Math.PI);
  return arc(CX, CY, r, -half, half);
}

export default registerLoader(defineLoader({
  name: 'sonar',
  title: 'Sonar',
  category: 'pulse',
  tier: 'paid',
  tags: ['sonar', 'signal', 'broadcast', 'wireless', 'transmit', 'waves', 'connect'],
  duration: 1800,
  still: 0.15,
  parts: {
    ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`w${i}`, { d: wave(4) }])),
    dot: { d: circle(CX, CY, 1.8), fill: 1 },
  },
  frame(p) {
    const out = {};
    for (let i = 0; i < N; i++) {
      const t = (p + i / N) % 1;
      const opacity = Math.min(1, t * 7) * Math.pow(1 - t, 1.2);
      out[`w${i}`] = { d: wave(3.5 + 12.5 * outQuad(t)), opacity };
    }
    // The dot gives a small kick each time an arc leaves (three per cycle).
    out.dot = { d: circle(CX, CY, 1.6 + 0.35 * (0.5 + 0.5 * Math.cos(TAU * N * p))) };
    return out;
  },
}));
