/** @mc-source  CO2 Emissions: high ↔ low — the big CO2 cloud over the stack shrinks and fades to a small puff. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const O = [7, 13];
const CLOUD = 'M 6.5 11.5 A 3 3 0 0 1 6.8 5.6 A 4.6 4.6 0 0 1 15.4 4.4 A 3.9 3.9 0 0 1 18 11.5 Z';
const shrink = { origin: O, low: { scale: 0.4, x: -0.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'emissions',
  title: 'CO2 Emissions',
  category: 'ecology',
  tier: 'free',
  tags: ['co2', 'emissions', 'carbon', 'pollution', 'climate'],
  states: ['high', 'low'],
  duration: 650,
  parts: {
    stack: { d: rect(5, 14.5, 4, 6.5, 0.5) },
    ground: { d: line(3, 21, 21, 21) },
    cloud: { d: CLOUD, ...shrink, low: { scale: 0.4, x: -0.5, opacity: 0.6 } },
    c: { d: arc(10.2, 8.4, 1.6, 45, 315), ...shrink, low: { scale: 0.4, x: -0.5, opacity: 0 } },
    o: { d: circle(14.4, 8.4, 1.6), ...shrink, low: { scale: 0.4, x: -0.5, opacity: 0 } },
  },
  timing: { cloud: { span: 0.8, ease: 'out' }, c: { span: 0.6 }, o: { span: 0.6 } },
  transitions: { 'low>high': { cloud: { span: 0.8, ease: 'outBack' }, c: { delay: 0.3, span: 0.7, ease: 'outBack' }, o: { delay: 0.3, span: 0.7, ease: 'outBack' } } },
}));
