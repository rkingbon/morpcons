/** @mc-source  Snow Globe: still ↔ shaken — the globe rocks on its base and flakes swirl up around the tiny house. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon } from '../shapes.js';

const rock = { origin: [12, 21] };
const flake = (x, y, x2, y2) => ({ d: circle(x, y, 0.3), fill: 1, opacity: 0, shaken: { d: circle(x2, y2, 0.4), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'snow-globe',
  title: 'Snow Globe',
  category: 'trips',
  tier: 'paid',
  tags: ['snow globe', 'souvenir', 'gift', 'winter', 'keepsake'],
  states: ['still', 'shaken'],
  duration: 650,
  parts: {
    glass: { d: circle(12, 10, 7.5), ...rock },
    base: { d: polygon([6.5, 21], [8, 17.5], [16, 17.5], [17.5, 21]), ...rock },
    house: { d: poly([9.5, 14.5], [9.5, 11.5], [12, 9.5], [14.5, 11.5], [14.5, 14.5], [9.5, 14.5]), ...rock },
    f1: flake(8, 14.5, 8.5, 7.5),
    f2: flake(16, 14.5, 15.5, 6.5),
    f3: flake(10, 14.5, 12, 5.5),
    f4: flake(14, 14.5, 16.5, 11),
  },
  loops: {
    shaken: (t) => {
      const s = (k) => ({ x: 0.5 * Math.sin(t / 300 + k), y: 0.6 * Math.cos(t / 260 + k * 1.7) });
      return { f1: s(0), f2: s(1.5), f3: s(3), f4: s(4.5) };
    },
  },
  transitions: {
    'still>shaken': {
      glass: { span: 0.8, wiggle: 10 }, base: { span: 0.8, wiggle: 10 }, house: { span: 0.8, wiggle: 10 },
      f1: { delay: 0.2, span: 0.7, ease: 'out' }, f2: { delay: 0.3, span: 0.7, ease: 'out' },
      f3: { delay: 0.25, span: 0.7, ease: 'out' }, f4: { delay: 0.3, span: 0.65, ease: 'out' },
    },
    'shaken>still': {
      f1: { span: 0.8, ease: 'in' }, f2: { delay: 0.1, span: 0.9, ease: 'in' }, f3: { delay: 0.05, span: 0.9, ease: 'in' }, f4: { span: 0.8, ease: 'in' },
    },
  },
}));
