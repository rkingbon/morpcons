/** @mc-source  Submarine: surfaced ↔ diving — the periscope retracts, the hull sinks below the wave line and bubbles rise. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, poly, rect } from '../shapes.js';

const wave = (h) => blob([[2, 8], [6, 8 - h], [10, 8], [14, 8 - h], [18, 8], [22, 8 - h]], { closed: false });
const SUB = ['hull', 'tower', 'gapT'];
const down = { diving: { y: 4 } };

export default registerMorpCon(defineMorpCon({
  name: 'submarine',
  title: 'Submarine',
  category: 'vehicles',
  tier: 'paid',
  tags: ['submarine', 'underwater', 'dive', 'sub', 'navy'],
  states: ['surfaced', 'diving'],
  duration: 680,
  parts: {
    gapT: { role: 'mask', d: rect(9, 5.5, 5, 6, 1.5), fill: 1, ...down },
    wave: { d: wave(1.2), mask: 'gapT', diving: { d: wave(1.2) } },
    hull: { d: rect(3, 11.5, 18, 6, 3), ...down },
    tower: { d: 'M 9.5 11.5 L 9.5 8 C 9.5 7 10 6.5 11 6.5 L 12.5 6.5 C 13.5 6.5 14 7 14 8 L 14 11.5', ...down },
    scope: { d: poly([12, 6.5], [12, 3.5], [14, 3.5]), diving: { d: poly([12, 7.5], [12, 7.5], [12, 7.5]), y: 4, opacity: 0 } },
    bubA: { d: circle(17.5, 12.5, 1.1), origin: [17.5, 14], opacity: 0, scale: 0.2, diving: { opacity: 1, scale: 1 } },
    bubB: { d: circle(19.5, 10, 0.8), fill: 1, origin: [17.5, 14], opacity: 0, scale: 0.2, diving: { opacity: 1, scale: 1 } },
  },
  loops: {
    diving: (t) => {
      const p = (t / 900) % 1;
      return { bubA: { y: -1.5 * p, opacity: Math.sin(p * Math.PI) }, bubB: { y: -1.5 * ((p + 0.5) % 1), opacity: Math.sin(((p + 0.5) % 1) * Math.PI) } };
    },
  },
  transitions: {
    'surfaced>diving': {
      scope: { span: 0.4, ease: 'in' },
      hull: { delay: 0.25, span: 0.75, ease: 'inOut' }, tower: { delay: 0.25, span: 0.75, ease: 'inOut' }, gapT: { delay: 0.25, span: 0.75, ease: 'inOut' },
      bubA: { delay: 0.6, span: 0.4, ease: 'outBack' }, bubB: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'diving>surfaced': {
      bubA: { span: 0.3 }, bubB: { span: 0.3 },
      hull: { span: 0.75, ease: 'out' }, tower: { span: 0.75, ease: 'out' }, gapT: { span: 0.75, ease: 'out' },
      scope: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
  },
}));
