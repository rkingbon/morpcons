/** @mc-source  Carbon Offset: idle ↔ offset — a small tree rises and the CO2 cloud floats into its canopy and disappears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const grow = { origin: [9, 21], scale: 0.5, offset: { scale: 1 } };
const float = { origin: [17, 6], offset: { x: -8, y: 5, scale: 0.3, opacity: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'carbon-offset',
  title: 'Carbon Offset',
  category: 'ecology',
  tier: 'paid',
  tags: ['offset', 'carbon', 'credits', 'neutral', 'trees'],
  states: ['idle', 'offset'],
  duration: 750,
  parts: {
    ground: { d: line(3, 21, 21, 21) },
    trunk: { d: line(9, 15, 9, 21), ...grow },
    canopy: { d: circle(9, 10, 5), ...grow },
    bubble: { d: 'M 14.6 8.5 A 2 2 0 0 1 15 4.9 A 2.6 2.6 0 0 1 19.6 5.4 A 1.6 1.6 0 0 1 19.8 8.5 Z', ...float },
  },
  timing: { trunk: { span: 0.6, ease: 'outBack' }, canopy: { span: 0.6, ease: 'outBack' }, bubble: { delay: 0.3, span: 0.7, ease: 'inOut' } },
  transitions: { 'offset>idle': { bubble: { delay: 0.3, span: 0.7, ease: 'out' }, trunk: { span: 0.6, ease: 'inOut' }, canopy: { span: 0.6, ease: 'inOut' } } },
}));
