/** @mc-source  Campervan: parked ↔ camping — the wedge pop-top lifts off the roof and an awning unrolls off the side on its pole. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'campervan',
  title: 'Campervan',
  category: 'trips',
  tier: 'paid',
  tags: ['campervan', 'rv', 'camper', 'motorhome', 'road', 'trip'],
  states: ['parked', 'camping'],
  duration: 620,
  parts: {
    wells: { role: 'mask', d: `${circle(11, 18.5, 2.7)} ${circle(18, 18.5, 2.7)}`, fill: 1 },
    body: { d: rect(7.5, 9, 14, 8.5, 2), mask: 'wells' },
    windshield: { d: poly([17.5, 9], [17.5, 12.5], [21.5, 12.5]) },
    // Hinged at the front, the roof wedge opens at the back.
    roof: { d: poly([16, 9], [10, 9], [10, 9]), camping: { d: poly([16, 9], [10, 5.5], [10, 9]) } },
    awning: { d: poly([7.5, 10.5], [2.5, 10.5], [2.5, 17.5]), draw: 0, camping: { draw: 1 } },
    wheelA: { d: circle(11, 18.5, 1.5) },
    wheelB: { d: circle(18, 18.5, 1.5) },
  },
  transitions: {
    'parked>camping': { roof: { span: 0.6, ease: 'outBack' }, awning: { delay: 0.35, span: 0.65, ease: 'out' } },
    'camping>parked': { awning: { span: 0.5 }, roof: { delay: 0.35, span: 0.65 } },
  },
}));
