/** @mc-source  Petals: eight soft capsules glow and swell one after another around the center. */
import { defineLoader, registerLoader } from '../loader.js';
import { polar } from '../shapes.js';

const N = 8;
const W = 0.6; // half-width of the capsule core (the stroke adds 1 on each side)
const f = (n) => String(Math.round(n * 1000) / 1000);

/** Filled capsule along the ray at `deg`, from radius r0 to r1. */
function capsule(deg, r0, r1) {
  const t = ((deg + 90) * Math.PI) / 180;
  const nx = Math.cos(t) * W;
  const ny = Math.sin(t) * W;
  const [ax, ay] = polar(12, 12, r0, deg);
  const [bx, by] = polar(12, 12, r1, deg);
  return `M ${f(ax + nx)} ${f(ay + ny)} L ${f(bx + nx)} ${f(by + ny)} A ${W} ${W} 0 0 0 ${f(bx - nx)} ${f(by - ny)} L ${f(ax - nx)} ${f(ay - ny)} A ${W} ${W} 0 0 0 ${f(ax + nx)} ${f(ay + ny)} Z`;
}

const angle = (i) => -90 + i * (360 / N);

export default registerLoader(defineLoader({
  name: 'petals',
  title: 'Petals',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'petals', 'flower', 'radial', 'soft', 'fade'],
  duration: 1600,
  still: 0.3,
  parts: Object.fromEntries(Array.from({ length: N }, (_, i) => [`p${i}`, { d: capsule(angle(i), 4.6, 8.2), fill: 1 }])),
  frame(p) {
    const out = {};
    for (let i = 0; i < N; i++) {
      const d = (((p - i / N) % 1) + 1) % 1;
      // A broad, smooth glow that peaks shortly after the leader passes.
      const b = Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * (d - 0.06)), 2.2);
      out[`p${i}`] = { d: capsule(angle(i), 4.6 - 0.4 * b, 8.2 + 0.6 * b), opacity: 0.2 + 0.8 * b };
    }
    return out;
  },
}));
