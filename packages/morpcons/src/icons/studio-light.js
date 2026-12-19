/** @mc-source  Studio Light: off ↔ on — the softbox face fills with light and rays spread out from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const BOX = polygon([4, 8.5], [11.5, 4], [11.5, 16], [4, 11.5]);
const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'studio-light',
  title: 'Studio Light',
  category: 'camera',
  tier: 'paid',
  tags: ['studio', 'light', 'softbox', 'lighting'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    glow: { d: BOX, fill: 1, opacity: 0, on: { opacity: 0.35 } },
    box: { d: BOX },
    pole: { d: line(7.5, 13.6, 7.5, 21) },
    base: { d: line(4.5, 21, 10.5, 21) },
    r1: ray(15, 10, 20.5, 10),
    r2: ray(14.5, 6, 19.5, 3.5),
    r3: ray(14.5, 14, 19.5, 16.5),
  },
  timing: {
    glow: { span: 0.5 },
    r1: { delay: 0.3, span: 0.5, ease: 'out' },
    r2: { delay: 0.4, span: 0.5, ease: 'out' },
    r3: { delay: 0.4, span: 0.5, ease: 'out' },
  },
  transitions: { 'on>off': { r1: { delay: 0, span: 0.4 }, r2: { delay: 0, span: 0.4 }, r3: { delay: 0, span: 0.4 }, glow: { delay: 0.2, span: 0.6 } } },
}));
