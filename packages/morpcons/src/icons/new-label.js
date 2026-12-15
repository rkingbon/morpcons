/** @mc-source  New Label: idle ↔ new — the round tag spins open into a starburst badge and a short NEW bar draws inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const O = [12, 12];
const ring = (a, b) => polygon(...Array.from({ length: 16 }, (_, i) => polar(12, 12, i % 2 ? b : a, -90 + i * 22.5)));

export default registerMorpCon(defineMorpCon({
  name: 'new-label',
  title: 'New Label',
  category: 'alerts',
  tier: 'paid',
  tags: ['new', 'label', 'badge', 'fresh', 'feature', 'release'],
  states: ['idle', 'new'],
  duration: 640,
  parts: {
    burst: { d: ring(7.5, 7.5), origin: O, new: { d: ring(10, 7.4), rotate: 45 } },
    bar: { d: line(8, 12, 16, 12), origin: O, opacity: 0, draw: 0, new: { opacity: 1, draw: 1 } },
    dot: { d: 'M 12 12 L 12 12', origin: O, new: { opacity: 0, scale: 0 } },
  },
  timing: {
    burst: { span: 0.75, ease: 'outBack', pop: 0.1 },
    dot: { span: 0.3, ease: 'in' },
    bar: { delay: 0.45, span: 0.5, ease: 'out' },
  },
}));
