/** @mc-source  Beacon: a dot with arcs on both sides — (( · )) — lighting up outward in sequence. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc, circle } from '../shapes.js';

const RADII = [5, 8.5];
const HALF = 38; // half-angle of each arc, degrees
const pulse = (q, w) => (q < w ? 0.5 - 0.5 * Math.cos((q / w) * 2 * Math.PI) : 0);

const right = (r) => arc(12, 12, r, -HALF, HALF);
const left = (r) => arc(12, 12, r, 180 - HALF, 180 + HALF);

export default registerLoader(defineLoader({
  name: 'beacon',
  title: 'Beacon',
  category: 'pulse',
  tier: 'paid',
  tags: ['beacon', 'broadcast', 'signal', 'live', 'radio', 'airdrop', 'transmit'],
  duration: 1500,
  still: 0.3,
  parts: {
    dot: { d: circle(12, 12, 1.8), fill: 1 },
    ...Object.fromEntries(RADII.flatMap((r, i) => [[`l${i}`, { d: left(r), opacity: 0.2 }], [`r${i}`, { d: right(r), opacity: 0.2 }]])),
  },
  frame(p) {
    const out = {};
    // The dot flashes first, then the inner pair, then the outer pair.
    const w0 = pulse(p, 0.4);
    out.dot = { d: circle(12, 12, 1.7 + 0.4 * w0) };
    RADII.forEach((r, i) => {
      const w = pulse((p - 0.16 * (i + 1) + 1) % 1, 0.45);
      const rr = r + 0.6 * w;
      out[`l${i}`] = { d: left(rr), opacity: 0.2 + 0.8 * w };
      out[`r${i}`] = { d: right(rr), opacity: 0.2 + 0.8 * w };
    });
    return out;
  },
}));
