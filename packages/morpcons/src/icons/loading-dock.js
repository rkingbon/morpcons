/** @mc-source  Loading Dock: empty ↔ loading — a trailer backs up against the raised dock and the waiting box slides across into it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const away = { x: 7, opacity: 0, loading: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'loading-dock',
  title: 'Loading Dock',
  category: 'shipping',
  tier: 'paid',
  tags: ['loading dock', 'bay', 'warehouse', 'unload', 'shipping'],
  states: ['empty', 'loading'],
  duration: 640,
  parts: {
    ground: { d: line(2.5, 21, 21.5, 21) },
    // Building edge: canopy over the bay, then the raised dock platform.
    building: { d: poly([11, 3.5], [3, 3.5], [3, 21]) },
    dock: { d: poly([3, 14], [9.5, 14], [9.5, 21]) },
    box: { d: rect(4.5, 9, 4, 5, 0.6), loading: { d: rect(13.5, 9, 4, 5, 0.6) } },
    trailer: { d: rect(11.5, 6.5, 10, 7.5, 1), ...away },
    wheel: { d: circle(17.5, 17.5, 1.8), ...away },
  },
  transitions: {
    'empty>loading': {
      trailer: { span: 0.55, ease: 'out' }, wheel: { span: 0.55, ease: 'out' },
      box: { delay: 0.5, span: 0.5, ease: 'inOut' },
    },
    'loading>empty': {
      box: { span: 0.5, ease: 'inOut' },
      trailer: { delay: 0.45, span: 0.55, ease: 'in' }, wheel: { delay: 0.45, span: 0.55, ease: 'in' },
    },
  },
}));
