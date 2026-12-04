/** @mc-source  Scalpel: idle ↔ cutting — the blade glides right along the skin and a dashed incision draws in behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Drawn flat with the tip at (3, 12), turned −40° around the tip.
const tool = 'M 3 12 L 9 9.5 L 18.5 9.5 A 1.5 1.5 0 0 1 18.5 12.5 L 9 12.5 C 7 13.4 4.8 13.3 3 12 Z';
const neck = line(9, 9.5, 9, 12.5);
const T = { rotate: -40, origin: [3, 12] };
const idle = { x: 1, y: 7 };
const cut = { x: 5.5, y: 7 };

export default registerMorpCon(defineMorpCon({
  name: 'scalpel',
  title: 'Scalpel',
  category: 'health',
  tier: 'paid',
  tags: ['scalpel', 'surgery', 'operation', 'surgeon', 'blade'],
  states: ['idle', 'cutting'],
  duration: 640,
  parts: {
    tool: { d: tool, ...T, ...idle, cutting: cut },
    neck: { d: neck, ...T, ...idle, cutting: cut },
    d1: { d: line(3, 20.5, 4, 20.5), draw: 0, cutting: { draw: 1 } },
    d2: { d: line(6, 20.5, 7, 20.5), draw: 0, cutting: { draw: 1 } },
  },
  transitions: {
    'idle>cutting': {
      tool: { span: 0.9, ease: 'inOut' },
      neck: { span: 0.9, ease: 'inOut' },
      d1: { delay: 0.25, span: 0.2, ease: 'linear' },
      d2: { delay: 0.6, span: 0.2, ease: 'linear' },
    },
    'cutting>idle': { d1: { span: 0.35 }, d2: { span: 0.35 }, tool: { delay: 0.2, span: 0.8 }, neck: { delay: 0.2, span: 0.8 } },
  },
}));
