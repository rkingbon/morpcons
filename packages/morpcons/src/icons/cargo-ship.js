/** @mc-source  Cargo Ship: docked ↔ sailing — the calm waterline breaks into waves that slide past under the bobbing, slightly rocking hull. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const ship = { origin: [12, 17] };
const wave = (x, a) => `M ${x} 21 Q ${x + 1.5} ${21 - a} ${x + 3} 21 Q ${x + 4.5} ${21 + a} ${x + 6} 21`;
const slide = (t, phase, x0) => {
  const p = ((t / 1400) + phase) % 1;
  return { x: x0 - 8 * p, opacity: Math.sin(p * Math.PI) };
};

export default registerMorpCon(defineMorpCon({
  name: 'cargo-ship',
  title: 'Cargo Ship',
  category: 'shipping',
  tier: 'paid',
  tags: ['cargo ship', 'sea freight', 'ocean', 'vessel', 'port'],
  states: ['docked', 'sailing'],
  duration: 560,
  parts: {
    hull: { d: polygon([2.5, 13], [21.5, 13], [19, 18], [5, 18]), ...ship },
    bridge: { d: rect(4, 6, 3, 7, 0.5), ...ship },
    load: { d: rect(9, 8, 10, 5, 0.5), ...ship },
    seam: { d: line(14, 8, 14, 13), ...ship },
    w1: { d: wave(5, 0), sailing: { d: wave(5, 1.4) } },
    w2: { d: wave(13, 0), sailing: { d: wave(13, 1.4) } },
  },
  loops: {
    sailing: (t) => {
      const bob = { y: 0.5 * Math.sin(t / 380), rotate: 1.5 * Math.sin(t / 520) };
      return { hull: bob, bridge: bob, load: bob, seam: bob, w1: slide(t, 0, 3), w2: slide(t, 0.5, 3) };
    },
  },
  transitions: {
    'docked>sailing': { w1: { span: 0.7, ease: 'out' }, w2: { delay: 0.15, span: 0.7, ease: 'out' } },
    'sailing>docked': { w1: { span: 0.6 }, w2: { span: 0.6 } },
  },
}));
