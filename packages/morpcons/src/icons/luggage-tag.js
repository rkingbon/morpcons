/** @mc-source  Luggage Tag: blank ↔ tagged — the string threads through the eyelet and loops off, then the name lines write onto the tag. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const t = { origin: [12, 12], rotate: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'luggage-tag',
  title: 'Luggage Tag',
  category: 'trips',
  tier: 'paid',
  tags: ['luggage', 'tag', 'label', 'bag', 'name'],
  states: ['blank', 'tagged'],
  duration: 600,
  parts: {
    tag: { d: polygon([6, 10], [10.5, 5.5], [13.5, 5.5], [18, 10], [18, 21], [6, 21]), ...t },
    eyelet: { d: circle(12, 9.5, 1.2), ...t },
    string: { d: 'M 12 9.5 C 12.5 5.5 15 2.5 20.5 3', draw: 0, tagged: { draw: 1 } },
    name: { d: line(9, 14.5, 15, 14.5), draw: 0, tagged: { draw: 1 } },
    addr: { d: line(9, 17.5, 13, 17.5), draw: 0, tagged: { draw: 1 } },
  },
  transitions: {
    'blank>tagged': {
      string: { span: 0.5, ease: 'out' },
      tag: { delay: 0.35, span: 0.4, wiggle: 6 }, eyelet: { delay: 0.35, span: 0.4, wiggle: 6 },
      name: { delay: 0.5, span: 0.3, ease: 'linear' }, addr: { delay: 0.7, span: 0.3, ease: 'linear' },
    },
    'tagged>blank': { name: { span: 0.3 }, addr: { span: 0.3 }, string: { delay: 0.3, span: 0.7 } },
  },
}));
