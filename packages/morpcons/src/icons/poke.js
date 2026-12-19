/** @mc-source  Poke: idle ↔ poked — the pointing hand jabs forward and three short motion lines pop at the fingertip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

// Mitten fist with the index finger extended to the right (one outline), plus a thumb crease.
const HAND = 'M 10 9 L 15.5 9 A 1.75 1.75 0 0 1 15.5 12.5 L 11 12.5 L 11 15.5 A 3.5 3.5 0 0 1 7.5 19 L 5.5 19 A 3.5 3.5 0 0 1 2 15.5 L 2 12.5 A 3.5 3.5 0 0 1 5.5 9 Z';
const THUMB = 'M 5 13.5 L 8.5 13.5';
const T = [19.5, 10.75];
const lines = [-50, 0, 50].map((a) => line(...polar(T[0], T[1], 0.6, a), ...polar(T[0], T[1], 2.2, a))).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'poke',
  title: 'Poke',
  category: 'community',
  tier: 'paid',
  tags: ['poke', 'nudge', 'ping', 'attention', 'hey', 'tap'],
  states: ['idle', 'poked'],
  duration: 560,
  parts: {
    hand: { d: HAND, x: 0, poked: { x: 1.8 } },
    thumb: { d: THUMB, x: 0, poked: { x: 1.8 } },
    lines: { d: lines, origin: [T[0] - 0.5, T[1]], opacity: 0, scale: 0.3, poked: { opacity: 1, scale: 1 } },
  },
  timing: {
    hand: { span: 0.45, ease: 'in' },
    thumb: { span: 0.45, ease: 'in' },
    lines: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'poked>idle': { lines: { delay: 0, span: 0.35, ease: 'inOut' }, hand: { delay: 0.15, span: 0.7, ease: 'inOut' }, thumb: { delay: 0.15, span: 0.7, ease: 'inOut' } },
  },
}));
