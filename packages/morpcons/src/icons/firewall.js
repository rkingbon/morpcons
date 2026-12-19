/** @mc-source  Firewall: off ↔ on — the top row of bricks drops onto the wall and a flame flickers to life on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const row = (y, joints) => [rect(3, y, 18, 3.5, 0.6), ...joints.map((x) => line(x, y, x, y + 3.5))].join(' ');
const FLAME = 'M 12 2 C 12.8 3.9 15.8 4.8 15.8 6.9 A 3.8 2.2 0 0 1 8.2 6.9 C 8.2 5.6 9 4.8 9.7 3.8 C 10.5 4.6 11.5 4.1 12 2 Z';

export default registerMorpCon(defineMorpCon({
  name: 'firewall',
  title: 'Firewall',
  category: 'privacy',
  tier: 'free',
  tags: ['firewall', 'network security', 'block', 'wall', 'protection', 'traffic'],
  states: ['off', 'on'],
  duration: 720,
  parts: {
    r1: { d: row(17.5, [9, 15]) },
    r2: { d: row(14, [6, 12, 18]) },
    r3: { d: row(10.5, [9, 15]), opacity: 0, y: -4, on: { opacity: 1, y: 0 } },
    flame: { d: FLAME, origin: [12, 9], opacity: 0, scale: 0.2, on: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'off>on': { r3: { span: 0.5, ease: 'outBack' }, flame: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'on>off': { flame: { span: 0.4, ease: 'in' }, r3: { delay: 0.35, span: 0.55, ease: 'in' } },
  },
  loops: {
    on: (t) => ({ flame: { scale: 1 + 0.05 * Math.sin(t / 110), rotate: 4 * Math.sin(t / 170) } }),
  },
}));
