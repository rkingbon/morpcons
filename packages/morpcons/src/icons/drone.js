/** @mc-source  Drone: grounded ↔ flying — the four rotors spin up and the quadcopter lifts off, a shadow appearing on the ground below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// Top-down quadcopter; rotors at the four corners.
const R = [[6.5, 6.5], [17.5, 6.5], [6.5, 15.5], [17.5, 15.5]];
const lift = { flying: { y: -1.5 } };
const craft = {
  body: { d: rect(9.5, 8.5, 5, 5, 1.5), ...lift },
  armA: { d: line(9.5, 9, 8, 8), ...lift },
  armB: { d: line(14.5, 9, 16, 8), ...lift },
  armC: { d: line(9.5, 13, 8, 14), ...lift },
  armD: { d: line(14.5, 13, 16, 14), ...lift },
};
R.forEach(([x, y], i) => {
  craft[`rotor${i}`] = { d: circle(x, y, 2.5), ...lift };
  craft[`blade${i}`] = { d: line(x - 1.6, y, x + 1.6, y), origin: [x, y], rotate: i % 2 ? 90 : 0, ...lift };
});

export default registerMorpCon(defineMorpCon({
  name: 'drone',
  title: 'Drone',
  category: 'vehicles',
  tier: 'paid',
  tags: ['drone', 'quadcopter', 'aerial', 'uav'],
  states: ['grounded', 'flying'],
  duration: 620,
  parts: {
    ...craft,
    shadow: { d: line(8, 21, 16, 21), origin: [12, 21], opacity: 0, scale: 0.4, flying: { opacity: 0.45, scale: 1 } },
  },
  loops: {
    flying: (t) => {
      const y = 0.4 * Math.sin(t / 300);
      const out = Object.fromEntries(Object.keys(craft).map((k) => [k, { y }]));
      R.forEach((_, i) => { out[`blade${i}`] = { y, rotate: (t * (i % 3 ? 1.6 : -1.6)) % 360 }; });
      out.shadow = { scale: 1 - 0.06 * Math.sin(t / 300) };
      return out;
    },
  },
  transitions: {
    'grounded>flying': {
      ...Object.fromEntries(Object.keys(craft).map((k) => [k, { delay: 0.2, span: 0.8, ease: 'out' }])),
      shadow: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'flying>grounded': Object.fromEntries(Object.keys(craft).map((k) => [k, { ease: 'inOut' }])),
  },
}));
