/** @mc-source  Security Tag: attached ↔ removed — the rounded anti-theft tag clamped under the garment hem wiggles free and drops away with its pin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const D = [12, 14];
const off = (extra = {}) => ({ origin: D, ...extra, removed: { y: 3.5, rotate: -10 } });

export default registerMorpCon(defineMorpCon({
  name: 'security-tag',
  title: 'Security Tag',
  category: 'retail',
  tier: 'paid',
  tags: ['security tag', 'anti-theft', 'eas', 'store security', 'tag'],
  states: ['attached', 'removed'],
  duration: 760,
  parts: {
    fabric: { d: 'M 2 2 L 22 2 L 22 6.5 Q 17 8.5 12 6.5 T 2 6.5 Z' },
    pinHead: { d: circle(12, 4.3, 1.1), fill: 1, ...off() },
    pin: { d: line(12, 5, 12, 11.8), ...off() },
    body: { d: rect(4, 9.5, 16, 9, 3.5), ...off() },
    dome: { d: circle(12, 14, 2.2), ...off() },
  },
  transitions: {
    'attached>removed': Object.fromEntries(['pinHead', 'pin', 'body', 'dome'].map((k) => [k, { span: 1, ease: 'outBack', wiggle: 6 }])),
    'removed>attached': Object.fromEntries(['pinHead', 'pin', 'body', 'dome'].map((k) => [k, { span: 0.8, ease: 'out', pop: 0.06 }])),
  },
}));
