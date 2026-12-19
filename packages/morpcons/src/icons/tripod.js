/** @mc-source  Tripod: folded ↔ extended — the legs spread wide as the center column lifts the mount. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const APEX = 10;

export default registerMorpCon(defineMorpCon({
  name: 'tripod',
  title: 'Tripod',
  category: 'camera',
  tier: 'paid',
  tags: ['tripod', 'stand', 'stability', 'mount'],
  states: ['folded', 'extended'],
  duration: 620,
  parts: {
    mount: { d: rect(8, 5.5, 8, 2.5, 1), extended: { d: rect(8, 2.5, 8, 2.5, 1) } },
    column: { d: line(12, 8, 12, APEX), extended: { d: line(12, 5, 12, APEX) } },
    legL: { d: line(11.4, APEX, 8.5, 21), extended: { d: line(11.4, APEX, 4, 21) } },
    legC: { d: line(12, APEX, 12, 21), extended: { d: line(12, APEX, 12, 18.5) } },
    legR: { d: line(12.6, APEX, 15.5, 21), extended: { d: line(12.6, APEX, 20, 21) } },
  },
  timing: {
    legL: { span: 0.7, ease: 'outBack' },
    legR: { span: 0.7, ease: 'outBack' },
    legC: { span: 0.7 },
    mount: { delay: 0.35, span: 0.65, ease: 'outBack' },
    column: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'extended>folded': { mount: { delay: 0, span: 0.5, ease: 'inOut' }, column: { delay: 0, span: 0.5, ease: 'inOut' }, legL: { delay: 0.35, span: 0.65, ease: 'inOut' }, legR: { delay: 0.35, span: 0.65, ease: 'inOut' }, legC: { delay: 0.35, span: 0.65 } },
  },
}));
