/** @mc-source  Sword: idle ↔ slash — the sword swings from the diagonal down past level and leaves two curved trails behind its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly } from '../shapes.js';

// Drawn along the x axis through (12, 12), then tilted to the idle diagonal.
const R = (x, y) => { const a = -Math.PI / 4, dx = x - 12, dy = y - 12; return [12 + dx * Math.cos(a) - dy * Math.sin(a), 12 + dx * Math.sin(a) + dy * Math.cos(a)]; };
const swing = { slash: { rotate: 62 } };

export default registerMorpCon(defineMorpCon({
  name: 'sword',
  title: 'Sword',
  category: 'games',
  tier: 'paid',
  tags: ['sword', 'attack', 'weapon', 'fight', 'rpg'],
  states: ['idle', 'slash'],
  duration: 480,
  parts: {
    trailA: { d: arc(12, 12, 9, -46, -6), draw: 0, opacity: 0, slash: { draw: 1, opacity: 1 } },
    trailB: { d: arc(12, 12, 5.6, -52, -16), draw: 0, opacity: 0, slash: { draw: 1, opacity: 1 } },
    blade: { d: poly(R(8.5, 13.2), R(19.4, 13.2), R(21, 12), R(19.4, 10.8), R(8.5, 10.8)), ...swing },
    guard: { d: line(...R(8.5, 8.6), ...R(8.5, 15.4)), ...swing },
    grip: { d: line(...R(8.5, 12), ...R(3.5, 12)), ...swing },
  },
  timing: {
    blade: { ease: 'outBack' }, guard: { ease: 'outBack' }, grip: { ease: 'outBack' },
  },
  transitions: {
    'idle>slash': { trailA: { delay: 0.1, span: 0.6, ease: 'out' }, trailB: { delay: 0.2, span: 0.6, ease: 'out' } },
    'slash>idle': { trailA: { span: 0.35 }, trailB: { span: 0.35 } },
  },
}));
