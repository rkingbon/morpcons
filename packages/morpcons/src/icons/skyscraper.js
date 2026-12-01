/** @mc-source  Skyscraper: building ↔ complete — the tower rises past its steel stubs, floors stack upward and the spire draws on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const tower = (y1, y2) => `M 6 21 L 6 ${y1} L 9 ${y1} L 9 ${y2} L 15 ${y2} L 15 ${y1} L 18 ${y1} L 18 21`;

export default registerMorpCon(defineMorpCon({
  name: 'skyscraper',
  title: 'Skyscraper',
  category: 'architecture',
  tier: 'paid',
  tags: ['skyscraper', 'tower', 'highrise', 'city', 'construction'],
  states: ['building', 'complete'],
  duration: 650,
  parts: {
    ground: { d: line(3, 21, 21, 21) },
    tower: { d: tower(14, 14), complete: { d: tower(10, 6) } },
    stubL: { d: line(9, 14, 9, 11), complete: { d: line(9, 10, 9, 6) } },
    stubR: { d: line(15, 14, 15, 11), complete: { d: line(15, 10, 15, 6) } },
    floor1: { d: line(6, 17.5, 18, 17.5) },
    floor2: { d: line(6, 14, 18, 14), opacity: 0, complete: { opacity: 1 } },
    spire: { d: line(12, 6, 12, 2.5), draw: 0, complete: { draw: 1 } },
  },
  transitions: {
    'building>complete': {
      tower: { span: 0.65, ease: 'inOut' },
      stubL: { span: 0.65, ease: 'inOut' },
      stubR: { span: 0.65, ease: 'inOut' },
      floor2: { delay: 0.25, span: 0.3 },
      spire: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'complete>building': {
      spire: { span: 0.3 },
      floor2: { delay: 0.5, span: 0.3 },
      tower: { delay: 0.2, span: 0.8 },
      stubL: { delay: 0.2, span: 0.8 },
      stubR: { delay: 0.2, span: 0.8 },
    },
  },
}));
