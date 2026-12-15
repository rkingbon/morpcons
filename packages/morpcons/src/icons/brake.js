/** @mc-source  Brake: released ↔ pressed — the pedal tilts down on its pivot and the caliper arcs clamp in around the disc. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const P = [5, 3.5];
const C = [15.5, 12];
const pedal = { origin: P, pressed: { rotate: 16 } };

export default registerMorpCon(defineMorpCon({
  name: 'brake',
  title: 'Brake',
  category: 'vehicles',
  tier: 'paid',
  tags: ['brake', 'pedal', 'stop', 'braking'],
  states: ['released', 'pressed'],
  duration: 480,
  parts: {
    arm: { d: line(5, 3.5, 7.5, 16.5), ...pedal },
    pad: { d: line(5, 18.5, 10, 17), ...pedal },
    disc: { d: circle(...C, 4) },
    hub: { d: circle(...C, 1), fill: 1 },
    top: { d: arc(...C, 6.5, -135, -45), pressed: { d: arc(...C, 5.6, -140, -40) } },
    bottom: { d: arc(...C, 6.5, 45, 135), pressed: { d: arc(...C, 5.6, 40, 140) } },
  },
  transitions: {
    'released>pressed': { arm: { span: 0.6, ease: 'out' }, pad: { span: 0.6, ease: 'out' }, top: { delay: 0.35, span: 0.65, ease: 'outBack' }, bottom: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'pressed>released': { top: { span: 0.5 }, bottom: { span: 0.5 }, arm: { delay: 0.2, span: 0.8, ease: 'outBack' }, pad: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
