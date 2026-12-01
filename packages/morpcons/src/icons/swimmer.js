/** @mc-source  Swimming: idle ↔ swimming — the arm sweeps up out of the water in a crawl stroke above the waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// A wave line: four smooth humps from x0 to x1 around y.
const wave = (x0, x1, y, a = 1) => {
  const s = (x1 - x0) / 4;
  let d = `M ${x0} ${y}`;
  for (let i = 0; i < 4; i++) {
    const xa = x0 + i * s;
    const dy = i % 2 === 0 ? -a : a;
    d += ` C ${xa + s * 0.35} ${y + dy * 1.3} ${xa + s * 0.65} ${y + dy * 1.3} ${xa + s} ${y}`;
  }
  return d;
};

const SH = [9.5, 14.5];

export default registerMorpCon(defineMorpCon({
  name: 'swimmer',
  title: 'Swimming',
  category: 'fitness',
  tier: 'free',
  tags: ['swimming', 'swim', 'pool', 'laps', 'water'],
  states: ['idle', 'swimming'],
  duration: 600,
  parts: {
    head: { d: circle(5, 12, 2), origin: [5, 12] },
    arm: { d: blob([[9.5, 14.5], [13.4, 15], [17, 12.6]], { closed: false }), origin: SH, swimming: { rotate: -58 } },
    wave1: { d: wave(2, 22, 17.5) },
    wave2: { d: wave(5, 19, 21, 0.8) },
  },
  loops: {
    swimming: (t) => ({
      arm: { rotate: 10 * Math.sin(t / 240) },
      head: { y: 0.4 * Math.sin(t / 240 + 1) },
      wave1: { x: 0.7 * Math.sin(t / 300) },
      wave2: { x: -0.7 * Math.sin(t / 300) },
    }),
  },
  transitions: {
    'idle>swimming': { arm: { ease: 'outBack' }, head: { hop: 0.8 }, wave1: { shake: 0.6 } },
    'swimming>idle': { arm: { ease: 'inOut' } },
  },
}));
