/** @mc-source  Staple Gun: idle ↔ fired — the lever squeezes down onto the body and a staple shoots out of the nose with a click. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const body = rect(3.5, 11, 15, 5.5, 1.5);
const PIVOT = [19.5, 8];
const staple = (y) => poly([4.5, y + 2], [4.5, y], [8.5, y], [8.5, y + 2]);

export default registerMorpCon(defineMorpCon({
  name: 'staple-gun',
  title: 'Staple Gun',
  category: 'workshop',
  tier: 'paid',
  tags: ['staple', 'gun', 'fasten', 'upholstery', 'tool'],
  states: ['idle', 'fired'],
  duration: 420,
  parts: {
    body: { d: body },
    spring: { d: line(18.5, 11, 19.5, 8) },
    lever: { d: line(5, 8, 19.5, 8), origin: PIVOT, rotate: -16, fired: { rotate: 0 } },
    staple: { d: staple(14.5), opacity: 0, fired: { d: staple(19), opacity: 1 } },
    clickA: { d: line(3.5, 6.5, 3.5, 6.5), opacity: 0, fired: { d: line(3.5, 6.5, 2.5, 5.5), opacity: 1 } },
    clickB: { d: line(6, 5.5, 6, 5.5), opacity: 0, fired: { d: line(6, 5.5, 6, 4), opacity: 1 } },
  },
  transitions: {
    'idle>fired': {
      lever: { span: 0.4, ease: 'in' },
      staple: { delay: 0.35, span: 0.4, ease: 'out' },
      clickA: { delay: 0.4, span: 0.4, ease: 'out', flash: 0.5 },
      clickB: { delay: 0.45, span: 0.4, ease: 'out', flash: 0.5 },
    },
    'fired>idle': {
      clickA: { span: 0.3 },
      clickB: { span: 0.3 },
      staple: { span: 0.4 },
      lever: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
