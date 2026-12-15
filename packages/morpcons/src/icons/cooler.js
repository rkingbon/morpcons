/** @mc-source  Cooler: closed ↔ open — the lid lifts and tips back while wavy chill lines rise out of the box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const lift = { origin: [12, 10.5], open: { y: -5.5, rotate: -8 } };
const chill = (x) => ({
  d: `M ${x} 11.5 C ${x - 1} 10.7 ${x + 1} 9.8 ${x} 9`,
  draw: 0, open: { draw: 1 },
});
const CHILL = ['c0', 'c1', 'c2'];

export default registerMorpCon(defineMorpCon({
  name: 'cooler',
  title: 'Cooler',
  category: 'trips',
  tier: 'paid',
  tags: ['cooler', 'ice', 'box', 'drinks', 'chest'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    box: { d: rect(4, 12, 16, 9, 2) },
    grip: { d: line(10, 15.5, 14, 15.5) },
    lid: { d: rect(3.5, 9, 17, 3, 1.2), ...lift },
    c0: chill(8.5),
    c1: chill(12),
    c2: chill(15.5),
  },
  loops: {
    open: (t) => Object.fromEntries(CHILL.map((k, i) => {
      const p = (t / 1100 + i / 3) % 1;
      return [k, { y: -1.2 * p, opacity: Math.sin(p * Math.PI) * 0.7 + 0.3 }];
    })),
  },
  transitions: {
    'closed>open': {
      lid: { span: 0.55, ease: 'outBack' },
      c0: { delay: 0.4, span: 0.5, ease: 'out' }, c1: { delay: 0.48, span: 0.5, ease: 'out' }, c2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'open>closed': { c0: { span: 0.3 }, c1: { span: 0.3 }, c2: { span: 0.3 }, lid: { delay: 0.2, span: 0.6, ease: 'inOut' } },
  },
}));
