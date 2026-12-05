/** @mc-source  Drone Delivery: idle → flying → dropped — the rotors spin up and the drone rises with its box, then lowers the box on a line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// Drone parts share a lift: 0 on the ground (idle), -1.5 in the air.
const craft = (extra = {}) => ({ y: 1.5, flying: { y: 0 }, dropped: { y: 0 }, ...extra });
const spin = (t, phase) => ({ scale: 0.35 + 0.65 * Math.abs(Math.cos(t / 45 + phase)) });

export default registerMorpCon(defineMorpCon({
  name: 'drone-delivery',
  title: 'Drone Delivery',
  category: 'shipping',
  tier: 'paid',
  tags: ['drone', 'delivery', 'aerial', 'air drop', 'fast'],
  states: ['idle', 'flying', 'dropped'],
  revert: { dropped: 2000 },
  duration: 560,
  parts: {
    body: { d: rect(8.5, 6, 7, 4, 1.5), ...craft() },
    armL: { d: poly([8.5, 8], [5, 8], [5, 4]), ...craft() },
    armR: { d: poly([15.5, 8], [19, 8], [19, 4]), ...craft() },
    rotorL: { d: line(2.5, 4, 7.5, 4), origin: [5, 4], ...craft() },
    rotorR: { d: line(16.5, 4, 21.5, 4), origin: [19, 4], ...craft() },
    tether: { d: line(12, 10, 12, 12), draw: 0, ...craft({ dropped: { y: 0, draw: 1, d: line(12, 10, 12, 15.5) } }) },
    box: { d: rect(8.5, 12, 7, 5.5, 1), ...craft({ dropped: { y: 0, d: rect(8.5, 15.5, 7, 5.5, 1) } }) },
  },
  loops: {
    flying: (t) => {
      const h = { y: 0.4 * Math.sin(t / 300) };
      return { body: h, armL: h, armR: h, box: h, tether: h, rotorL: { ...h, ...spin(t, 0) }, rotorR: { ...h, ...spin(t, 1) } };
    },
    dropped: (t) => ({ rotorL: spin(t, 0), rotorR: spin(t, 1) }),
  },
  transitions: {
    'idle>flying': { rotorL: { span: 0.6 }, rotorR: { span: 0.6 }, body: { delay: 0.2, span: 0.8, ease: 'out' }, armL: { delay: 0.2, span: 0.8, ease: 'out' }, armR: { delay: 0.2, span: 0.8, ease: 'out' }, box: { delay: 0.25, span: 0.75, ease: 'out' }, tether: { delay: 0.25, span: 0.75, ease: 'out' } },
    'flying>dropped': { tether: { span: 0.9, ease: 'inOut' }, box: { span: 0.9, ease: 'inOut', hop: 0.5 } },
    'dropped>idle': { tether: { span: 0.6 }, box: { span: 0.7, ease: 'inOut' }, body: { delay: 0.3, span: 0.7, ease: 'inOut' }, armL: { delay: 0.3, span: 0.7, ease: 'inOut' }, armR: { delay: 0.3, span: 0.7, ease: 'inOut' }, rotorL: { delay: 0.3, span: 0.7 }, rotorR: { delay: 0.3, span: 0.7 } },
  },
}));
