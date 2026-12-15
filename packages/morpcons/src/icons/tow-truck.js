/** @mc-source  Tow Truck: idle ↔ towing — the hook boom lifts and a small car tilts up on the cable behind the truck. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// Side view facing right; wheels on y 18.
const body = 'M 20.3 18 L 21 18 C 21.3 18 21.5 17.8 21.5 17.5 L 21.5 14 L 19.5 10.5 L 15.5 10.5 L 15.5 15.5 L 8.5 15.5 L 8.5 18 L 9.7 18';
const T = [6.5, 16];

export default registerMorpCon(defineMorpCon({
  name: 'tow-truck',
  title: 'Tow Truck',
  category: 'vehicles',
  tier: 'paid',
  tags: ['tow', 'truck', 'roadside', 'breakdown', 'recovery'],
  states: ['idle', 'towing'],
  duration: 650,
  parts: {
    body: { d: body },
    sill: { d: line(13.3, 18, 16.7, 18) },
    rear: { d: circle(11.5, 18, 1.8) },
    front: { d: circle(18.5, 18, 1.8) },
    boom: { d: line(10, 15.5, 5.5, 12), towing: { d: line(10, 15.5, 6.5, 8.5) } },
    cable: { d: poly([5.5, 12], [5.5, 14.5], [4.2, 14.5]), towing: { d: poly([6.5, 8.5], [6.5, 11], [6.5, 11]) } },
    // Towed car: a small tilted body and its rear wheel, hanging off the hook.
    car: { d: rect(2, 12.5, 5.5, 3.5, 1.2), origin: T, rotate: -35, opacity: 0, y: 3, towing: { opacity: 1, y: 0 } },
    carWheel: { d: circle(3.5, 18.5, 1.3), opacity: 0, y: 2, towing: { opacity: 1, y: 0 } },
  },
  transitions: {
    'idle>towing': {
      boom: { span: 0.6, ease: 'outBack' }, cable: { span: 0.6, ease: 'outBack' },
      car: { delay: 0.35, span: 0.65, ease: 'out' }, carWheel: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'towing>idle': { car: { span: 0.45 }, carWheel: { span: 0.45 }, boom: { delay: 0.3, span: 0.7 }, cable: { delay: 0.3, span: 0.7 } },
  },
}));
