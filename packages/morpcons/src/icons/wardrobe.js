/** @mc-source  Wardrobe: closed ↔ open — the two doors swing outward and reveal a rail of hangers inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon, rect } from '../shapes.js';

const hanger = (x) => `${poly([x - 2.2, 10.5], [x, 8.5], [x + 2.2, 10.5])} ${line(x, 8.5, x, 6.5)}`;

export default registerMorpCon(defineMorpCon({
  name: 'wardrobe',
  title: 'Wardrobe',
  category: 'household',
  tier: 'paid',
  tags: ['wardrobe', 'closet', 'clothes', 'bedroom', 'furniture'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    frame: { d: rect(6, 3, 12, 17, 1.5) },
    legs: { d: `${line(7.5, 20, 7.5, 21.5)} ${line(16.5, 20, 16.5, 21.5)}` },
    rail: { d: line(7.5, 6.5, 16.5, 6.5), opacity: 0, open: { opacity: 1 } },
    hangers: { d: `${hanger(9.5)} ${hanger(14.5)}`, opacity: 0, y: -1, open: { opacity: 1, y: 0 } },
    doorL: { d: polygon([6, 3], [12, 3], [12, 20], [6, 20]), open: { d: polygon([6, 3], [2.5, 5], [2.5, 18], [6, 20]) } },
    doorR: { d: polygon([18, 3], [12, 3], [12, 20], [18, 20]), open: { d: polygon([18, 3], [21.5, 5], [21.5, 18], [18, 20]) } },
    knobL: { d: circle(10.3, 11.5, 0.6), fill: 1, open: { d: circle(3.8, 11.5, 0.5) } },
    knobR: { d: circle(13.7, 11.5, 0.6), fill: 1, open: { d: circle(20.2, 11.5, 0.5) } },
  },
  transitions: {
    'closed>open': {
      doorL: { span: 0.6, ease: 'inOut' }, doorR: { span: 0.6, ease: 'inOut' }, knobL: { span: 0.6, ease: 'inOut' }, knobR: { span: 0.6, ease: 'inOut' },
      rail: { delay: 0.35, span: 0.4 }, hangers: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'open>closed': { hangers: { span: 0.3 }, rail: { span: 0.3 }, doorL: { delay: 0.2, span: 0.6, ease: 'inOut' }, doorR: { delay: 0.2, span: 0.6, ease: 'inOut' }, knobL: { delay: 0.2, span: 0.6, ease: 'inOut' }, knobR: { delay: 0.2, span: 0.6, ease: 'inOut' } },
  },
}));
