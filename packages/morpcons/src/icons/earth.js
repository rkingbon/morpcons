/** @mc-source  Planet Earth: healthy ↔ warming — the planet with its continents settles low-left as heat waves rise above it and a thermometer climbs beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const move = { origin: [12, 12], warming: { scale: 0.76, x: -2.6, y: 2.8 } };
const wave = (x) => `M ${x} 6.3 Q ${x - 1.2} 5.1 ${x} 3.9 Q ${x + 1.2} 2.7 ${x} 1.5`;
const heat = { draw: 0, opacity: 0, warming: { draw: 1, opacity: 1 } };
const thermo = { opacity: 0, x: 2, warming: { opacity: 1, x: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'earth',
  title: 'Planet Earth',
  category: 'ecology',
  tier: 'free',
  tags: ['earth', 'planet', 'climate', 'warming', 'world'],
  states: ['healthy', 'warming'],
  duration: 700,
  parts: {
    globe: { d: circle(12, 12, 9), ...move },
    landA: { d: 'M 7 4.5 L 7 5.5 A 2.5 2.5 0 0 0 9.5 8 A 2 2 0 0 1 11.5 10 A 2 2 0 0 0 15.5 10 A 2 2 0 0 1 17.5 8 L 20.1 8', ...move },
    landB: { d: 'M 3.1 11 L 5 11 A 2 2 0 0 1 7 13 L 7 14 A 2 2 0 0 0 9 16 A 2 2 0 0 1 11 18 L 11 20.9', ...move },
    landC: { d: 'M 20.5 15 L 17 15 A 2 2 0 0 0 15 17 L 15 20.5', ...move },
    w1: { d: wave(6.5), ...heat },
    w2: { d: wave(11), ...heat },
    tube: { d: rect(18.3, 2.5, 2.6, 9.5, 1.3), ...thermo },
    bulb: { d: circle(19.6, 14.3, 2.2), fill: 1, ...thermo },
    level: { d: line(19.6, 13, 19.6, 5), draw: 0, warming: { draw: 1 } },
  },
  timing: {
    w1: { delay: 0.3, span: 0.6, ease: 'out' },
    w2: { delay: 0.4, span: 0.6, ease: 'out' },
    tube: { delay: 0.2, span: 0.5, ease: 'out' },
    bulb: { delay: 0.2, span: 0.5, ease: 'out' },
    level: { delay: 0.5, span: 0.5, ease: 'out' },
  },
  transitions: { 'warming>healthy': { level: { delay: 0, span: 0.4 }, w1: { delay: 0, span: 0.4 }, w2: { delay: 0, span: 0.4 }, tube: { delay: 0.2, span: 0.4 }, bulb: { delay: 0.2, span: 0.4 } } },
  loops: { warming: (t) => { const s = (p) => Math.sin(t / 380 + p); return { w1: { y: -0.6 * s(0) }, w2: { y: -0.6 * s(1.6) } }; } },
}));
