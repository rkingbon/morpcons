/** @mc-source  Protractor: idle ↔ measuring — a measuring arm lifts off the base, swings across the half-moon scale and springs to a stop on an angle tick. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, line, polar } from '../shapes.js';

const C = [12, 17];
const R = 9;
const tick = (deg) => ({ d: line(...polar(...C, 4.8, deg), ...polar(...C, 6.6, deg)) });

export default registerMorpCon(defineMorpCon({
  name: 'protractor',
  title: 'Protractor',
  category: 'geometry',
  tier: 'paid',
  tags: ['protractor', 'angle', 'degrees', 'measure', 'school'],
  states: ['idle', 'measuring'],
  duration: 760,
  parts: {
    body: { d: arcPath(...C, R, 180, 360) + ' Z' },
    t1: tick(225),
    t2: tick(270),
    t3: tick(315),
    arm: { d: line(...C, C[0] + 10, C[1]), origin: C, measuring: { rotate: -45 } },
  },
  timing: {
    arm: { span: 1, ease: 'spring' },
  },
  transitions: {
    'measuring>idle': { arm: { span: 0.8, ease: 'inOut' } },
  },
}));
