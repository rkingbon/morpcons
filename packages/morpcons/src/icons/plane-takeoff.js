/** @mc-source  Plane Takeoff: ground ↔ airborne — the nose pitches up, the plane lifts off the runway line and the gear tucks in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Side view facing right: fuselage with tail fin, swept wing as one stroke.
const fuselage = blob([[3, 8, 0], [5, 8, 0], [8, 12, 0], [18.5, 12, 1], [21, 13.5, 1], [18.5, 15, 1], [5, 15, 0], [3.5, 13.5, 0]]);
const PLANE = ['fuselage', 'wing', 'gearA', 'gearB'];
const lift = { airborne: { rotate: -18, y: -3.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'plane-takeoff',
  title: 'Plane Takeoff',
  category: 'vehicles',
  tier: 'free',
  tags: ['plane', 'takeoff', 'departure', 'flight', 'airport'],
  states: ['ground', 'airborne'],
  duration: 640,
  parts: {
    runway: { d: line(2.5, 21, 21.5, 21) },
    fuselage: { d: fuselage, origin: [12, 13.5], y: -0.5, ...lift },
    wing: { d: line(13, 13.5, 9.5, 17.5), origin: [12, 13.5], y: -0.5, ...lift },
    gearA: { d: circle(16.5, 17.2, 0.9), fill: 1, origin: [12, 13.5], y: -0.5, airborne: { ...lift.airborne, opacity: 0 } },
    gearB: { d: circle(6, 17.2, 0.9), fill: 1, origin: [12, 13.5], y: -0.5, airborne: { ...lift.airborne, opacity: 0 } },
  },
  transitions: {
    'ground>airborne': {
      ...Object.fromEntries(PLANE.map((k) => [k, { span: 0.85, ease: 'inOut' }])),
      gearA: { span: 0.85, ease: 'inOut' }, gearB: { span: 0.85, ease: 'inOut' },
    },
    'airborne>ground': {
      ...Object.fromEntries(PLANE.map((k) => [k, { span: 0.85, ease: 'out' }])),
      gearA: { span: 0.85, ease: 'out' }, gearB: { span: 0.85, ease: 'out' },
    },
  },
}));
