/** @mc-source  Card Terminal: idle ↔ approved — a card dips into the handheld terminal and its screen draws a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const key = (x) => ({ d: circle(x, 18.5, 0.35), fill: 1 });

export default registerMorpCon(defineMorpCon({
  name: 'pos-terminal',
  title: 'Card Terminal',
  category: 'retail',
  tier: 'paid',
  tags: ['pos', 'terminal', 'card reader', 'point of sale', 'payment'],
  states: ['idle', 'approved'],
  duration: 640,
  parts: {
    card: { d: rect(8, 2, 8, 5, 1), approved: { d: rect(8, 4.6, 8, 2.4, 1) } },
    body: { d: rect(5, 7, 14, 15, 2.5) },
    screen: { d: rect(8, 9.5, 8, 5.5, 1) },
    amount: { d: line(10.5, 12.25, 13.5, 12.25), approved: { draw: 0, opacity: 0 } },
    check: { d: poly([10.2, 12.4], [11.6, 13.7], [13.9, 11.1]), draw: 0, approved: { draw: 1 } },
    k1: key(9),
    k2: key(12),
    k3: key(15),
  },
  timing: {
    card: { span: 0.5, ease: 'inOut' },
    body: { delay: 0.35, span: 0.4, hop: 0.6 },
    amount: { delay: 0.4, span: 0.25 },
    check: { delay: 0.5, span: 0.5, ease: 'out' },
  },
  transitions: {
    'approved>idle': { check: { delay: 0, span: 0.4 }, amount: { delay: 0.3, span: 0.4 }, card: { delay: 0.2, span: 0.6, ease: 'out' }, body: { delay: 0, span: 0.3, hop: 0 } },
  },
}));
