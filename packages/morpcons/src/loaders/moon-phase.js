/** @mc-source  Moon phase: the moon waxes from new to full and wanes back as its terminator sweeps across. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const R = 8.5;
const f = (n) => String(Math.round(n * 1000) / 1000);

/**
 * Lit part at phase q (0 new → 0.5 full → 1 new): the limb on the lit side plus an
 * elliptical terminator. Flag flips happen only where they are invisible
 * (straight terminator at the quarters; full disc / empty at full and new).
 */
function lit(q) {
  const phi = 2 * Math.PI * q;
  const rx = R * Math.abs(Math.cos(phi));
  const waxing = q < 0.5;
  const limb = waxing ? 1 : 0;
  const crescent = q < 0.25 || q > 0.75;
  // Terminator from bottom back to top: bulges toward the limb in a crescent, away from it when gibbous.
  const term = waxing ? (crescent ? 0 : 1) : (crescent ? 1 : 0);
  return `M 12 ${f(12 - R)} A ${f(R)} ${f(R)} 0 0 ${limb} 12 ${f(12 + R)} A ${f(rx)} ${f(R)} 0 0 ${term} 12 ${f(12 - R)} Z`;
}

export default registerLoader(defineLoader({
  name: 'moon-phase',
  title: 'Moon phase',
  category: 'orbit',
  tier: 'paid',
  tags: ['moon', 'phase', 'lunar', 'night', 'crescent', 'cycle'],
  duration: 3200,
  still: 0.18,
  parts: {
    outline: { d: circle(12, 12, R) },
    lit: { d: lit(0.18), fill: 1 },
  },
  frame(p) {
    // A gentle ease: lingers slightly at full and new without hiding the crescents.
    const q = p - 0.025 * Math.sin(4 * Math.PI * p);
    return { lit: { d: lit(q) } };
  },
}));
