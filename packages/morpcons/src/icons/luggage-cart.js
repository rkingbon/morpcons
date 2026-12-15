/** @mc-source  Luggage Cart: empty ↔ loaded — a suitcase and a bag drop onto the trolley one after the other and it rolls forward a little. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const roll = { x: -0.5, loaded: { x: 0.5 } };
const drop = (y) => ({ x: -0.5, y: -y, opacity: 0, loaded: { x: 0.5, y: 0, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'luggage-cart',
  title: 'Luggage Cart',
  category: 'trips',
  tier: 'paid',
  tags: ['luggage', 'cart', 'trolley', 'airport', 'bags'],
  states: ['empty', 'loaded'],
  duration: 640,
  parts: {
    frame: { d: poly([4, 3.5], [6, 3.5], [6, 18], [19.5, 18]), ...roll },
    wheelL: { d: circle(8.5, 20.5, 1.2), ...roll },
    wheelR: { d: circle(17, 20.5, 1.2), ...roll },
    case: { d: rect(9, 11, 9.5, 7, 1.5), ...drop(4) },
    bag: { d: rect(10.5, 6.5, 6.5, 4.5, 1.2), ...drop(3) },
    grip: { d: poly([12.5, 6.5], [12.5, 5], [15, 5], [15, 6.5]), ...drop(3) },
  },
  transitions: {
    'empty>loaded': {
      case: { span: 0.45, ease: 'in' },
      bag: { delay: 0.3, span: 0.45, ease: 'in' }, grip: { delay: 0.3, span: 0.45, ease: 'in' },
      frame: { delay: 0.6, span: 0.4, ease: 'outBack' }, wheelL: { delay: 0.6, span: 0.4, ease: 'outBack' }, wheelR: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'loaded>empty': {
      bag: { span: 0.4, ease: 'out' }, grip: { span: 0.4, ease: 'out' },
      case: { delay: 0.25, span: 0.45, ease: 'out' },
      frame: { delay: 0.5, span: 0.5 }, wheelL: { delay: 0.5, span: 0.5 }, wheelR: { delay: 0.5, span: 0.5 },
    },
  },
}));
