/** @mc-source  Lens Filter: clear ↔ polarized — the filter disc turns a quarter on its rim, the glare lines fade and the glass tints. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const C = [12, 12];

export default registerMorpCon(defineMorpCon({
  name: 'lens-filter',
  title: 'Lens Filter',
  category: 'camera',
  tier: 'paid',
  tags: ['lens', 'filter', 'polarizer', 'nd'],
  states: ['clear', 'polarized'],
  duration: 720,
  parts: {
    rim: { d: circle(12, 12, 9) },
    glass: { d: circle(12, 12, 6), fill: 0, polarized: { fill: 0.3 } },
    tick: { d: line(12, 3, 12, 6), origin: C, polarized: { rotate: 90 } },
    glare1: { d: line(8.6, 11, 11, 8.6), polarized: { opacity: 0, draw: 0 } },
    glare2: { d: line(10.2, 14, 14, 10.2), polarized: { opacity: 0, draw: 0 } },
  },
  timing: { tick: { span: 0.9, ease: 'inOut' }, glass: { delay: 0.3, span: 0.7 }, glare1: { span: 0.5 }, glare2: { delay: 0.1, span: 0.5 } },
}));
