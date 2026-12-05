/** @mc-source  Ambulance: idle ↔ siren — the roof light flashes on and alert arcs pulse from both sides of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

// Box van facing right: tall box at the back, lower cab with a sloped windshield at the front.
const body =
  'M 19 18 L 20.5 18 C 21.1 18 21.5 17.6 21.5 17 L 21.5 14 C 21.5 13.6 21.4 13.3 21.2 13 L 19.8 10.6 ' +
  'C 19.5 10.2 19.1 10 18.6 10 L 15.5 10 L 15.5 8 C 15.5 7.4 15.1 7 14.5 7 L 3.5 7 C 2.9 7 2.5 7.4 2.5 8 ' +
  'L 2.5 17 C 2.5 17.6 2.9 18 3.5 18 L 5 18';

export default registerMorpCon(defineMorpCon({
  name: 'ambulance',
  title: 'Ambulance',
  category: 'vehicles',
  tier: 'paid',
  tags: ['ambulance', 'emergency', 'medical', 'siren', 'paramedic'],
  states: ['idle', 'siren'],
  duration: 520,
  parts: {
    body: { d: body },
    sill: { d: line(9, 18, 15, 18) },
    rear: { d: circle(7, 18, 2) },
    front: { d: circle(17, 18, 2) },
    crossV: { d: line(9, 10, 9, 14.5) },
    crossH: { d: line(6.75, 12.25, 11.25, 12.25) },
    light: { d: 'M 7.5 7 L 7.5 5.5 A 1.5 1.5 0 0 1 10.5 5.5 L 10.5 7', origin: [9, 7], siren: { fill: 1 } },
    arcL: { d: arc(9, 5.5, 3, 205, 235), opacity: 0, siren: { d: arc(9, 5.5, 4.2, 195, 245), opacity: 1 } },
    arcR: { d: arc(9, 5.5, 3, 305, 335), opacity: 0, siren: { d: arc(9, 5.5, 4.2, 295, 345), opacity: 1 } },
  },
  loops: {
    siren: (t) => {
      const p = 0.55 + 0.45 * Math.cos(t / 170);
      return { arcL: { opacity: p, scale: 0.92 + 0.08 * p }, arcR: { opacity: p, scale: 0.92 + 0.08 * p }, light: { opacity: 0.75 + 0.25 * p } };
    },
  },
  transitions: {
    'idle>siren': {
      light: { span: 0.45, pop: 0.25, ease: 'out' },
      arcL: { delay: 0.3, span: 0.7, ease: 'outBack' }, arcR: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'siren>idle': { arcL: { span: 0.45 }, arcR: { span: 0.45 }, light: { delay: 0.3, span: 0.7 } },
  },
}));
