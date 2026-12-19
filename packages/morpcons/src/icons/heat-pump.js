/** @mc-source  Heat Pump: off ↔ on — the fan in the outdoor unit spins and warm curls rise from the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const curl = (x) => `M ${x} 6 C ${x - 1.6} 4.8 ${x + 1.6} 3.2 ${x} 2`;

export default registerMorpCon(defineMorpCon({
  name: 'heat-pump',
  title: 'Heat Pump',
  category: 'ecology',
  tier: 'paid',
  tags: ['heat', 'pump', 'hvac', 'efficient', 'heating'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    box: { d: rect(2, 8, 20, 13, 2) },
    grille: { d: 'M 5 12 L 8 12 M 5 14.5 L 8 14.5 M 5 17 L 8 17' },
    ring: { d: circle(15, 14.5, 4) },
    blades: { d: 'M 15 12.3 L 15 16.7 M 12.8 14.5 L 17.2 14.5', origin: [15, 14.5] },
    heat: { d: curl(9) + ' ' + curl(15), draw: 0, on: { draw: 1 } },
  },
  timing: { blades: { span: 1, ease: 'out' }, heat: { delay: 0.3, span: 0.7, ease: 'out' } },
  loops: {
    on: (t) => ({ blades: { rotate: (t / 4) % 360 }, heat: { y: -0.6 * Math.sin((t / 700) * Math.PI) } }),
  },
}));
