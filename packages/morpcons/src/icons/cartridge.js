/** @mc-source  Cartridge: ejected → inserted — the cartridge slides down into the console slot and the power light comes on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const sink = { y: 5 };

export default registerMorpCon(defineMorpCon({
  name: 'cartridge',
  title: 'Cartridge',
  category: 'games',
  tier: 'paid',
  tags: ['cartridge', 'game', 'retro', 'console'],
  states: ['ejected', 'inserted'],
  duration: 600,
  parts: {
    slot: { role: 'mask', d: rect(3, 14, 18, 7, 2), fill: 1 },
    cart: { d: rect(6, 2.5, 12, 10.5, 1.5), mask: 'slot', inserted: sink },
    label: { d: rect(8.5, 5, 7, 3.5, 0.8), mask: 'slot', inserted: sink },
    console: { d: rect(3, 14, 18, 7, 2) },
    led: { d: circle(7, 17.5, 1), fill: 0, inserted: { fill: 1 } },
    vent: { d: line(12, 17.5, 17.5, 17.5) },
  },
  transitions: {
    'ejected>inserted': { cart: { span: 0.6, ease: 'in' }, label: { span: 0.6, ease: 'in' }, console: { delay: 0.55, span: 0.3, hop: -0.5 }, led: { delay: 0.7, span: 0.3, pop: 0.4 } },
    'inserted>ejected': { led: { span: 0.25 }, cart: { delay: 0.2, span: 0.8, ease: 'outBack' }, label: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
