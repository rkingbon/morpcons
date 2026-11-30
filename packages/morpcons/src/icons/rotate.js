/** @mc-source  Portrait ↔ landscape — the frame turns a quarter around its center, following the curved arrow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, rect } from '../shapes.js';

const C = [11, 13.5];

export default registerMorpCon(defineMorpCon({
  name: 'rotate',
  title: 'Rotate',
  category: 'creative',
  tier: 'paid',
  tags: ['rotate', 'orientation', 'portrait', 'landscape', 'turn', 'image', 'screen', 'rotate 90'],
  states: ['portrait', 'landscape'],
  duration: 560,
  parts: {
    frame: { d: rect(6.75, 7, 8.5, 13, 2), origin: C, landscape: { rotate: 90 } },
    curve: { d: arc(11, 13.5, 10.5, -112, -25), origin: C },
    head: { d: arcHead(11, 13.5, 10.5, -25, 3), origin: C },
  },
  timing: { frame: { ease: 'outBack' } },
  transitions: {
    'portrait>landscape': { curve: { wiggle: 10, span: 0.8 }, head: { wiggle: 10, span: 0.8 } },
    'landscape>portrait': { curve: { wiggle: -10, span: 0.8 }, head: { wiggle: -10, span: 0.8 } },
  },
}));
