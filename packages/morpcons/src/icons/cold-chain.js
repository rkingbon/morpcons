/** @mc-source  Cold Chain: idle → cold — a snowflake spins onto the box and the thermometer level drops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const flake = [0, 60, 120].map((a) => line(...polar(9, 15.5, 3, a), ...polar(9, 15.5, 3, a + 180))).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'cold-chain',
  title: 'Cold Chain',
  category: 'shipping',
  tier: 'paid',
  tags: ['cold chain', 'refrigerated', 'frozen', 'temperature', 'perishable'],
  states: ['idle', 'cold'],
  duration: 640,
  parts: {
    box: { d: rect(2.5, 8.5, 13, 12.5, 1.5) },
    lid: { d: line(2.5, 11.5, 15.5, 11.5) },
    flake: { d: flake, origin: [9, 15.5], scale: 0, rotate: -120, cold: { scale: 1, rotate: 0 } },
    tube: { d: 'M 17.5 16.2 L 17.5 4.5 A 1.5 1.5 0 0 1 20.5 4.5 L 20.5 16.2' },
    bulb: { d: circle(19, 18.5, 2.6) },
    level: { d: line(19, 16.5, 19, 6), cold: { d: line(19, 16.5, 19, 13) } },
  },
  transitions: {
    'idle>cold': { flake: { span: 0.7, ease: 'outBack' }, level: { delay: 0.3, span: 0.7, ease: 'inOut' } },
    'cold>idle': { level: { span: 0.6, ease: 'inOut' }, flake: { delay: 0.2, span: 0.6, ease: 'in' } },
  },
}));
