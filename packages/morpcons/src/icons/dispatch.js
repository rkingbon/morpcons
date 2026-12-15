/** @mc-source  Dispatch: queued → dispatched — the parcel slides out of the doorway along an arrow and speeds off with motion lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const out = { x: 9.5 };

export default registerMorpCon(defineMorpCon({
  name: 'dispatch',
  title: 'Dispatch',
  category: 'shipping',
  tier: 'paid',
  tags: ['dispatch', 'ship out', 'fulfil', 'send', 'outbound'],
  states: ['queued', 'dispatched'],
  duration: 620,
  parts: {
    door: { d: poly([3, 20], [3, 4], [11, 4], [11, 9]) },
    sill: { d: line(3, 20, 11, 20) },
    box: { d: rect(4.5, 12, 6, 6, 1), dispatched: out },
    tape: { d: line(7.5, 12, 7.5, 14.5), dispatched: out },
    arrow: { d: poly([10, 21.5], [21, 21.5]), draw: 0, dispatched: { draw: 1 } },
    sp1: { d: line(10, 13.5, 10, 13.5), opacity: 0, dispatched: { d: line(9.5, 13.5, 12.5, 13.5), opacity: 1 } },
    sp2: { d: line(10, 16.5, 10, 16.5), opacity: 0, dispatched: { d: line(10.5, 16.5, 12.5, 16.5), opacity: 1 } },
  },
  transitions: {
    'queued>dispatched': {
      box: { span: 0.6, ease: 'in' }, tape: { span: 0.6, ease: 'in' },
      arrow: { delay: 0.1, span: 0.5, ease: 'out' },
      sp1: { delay: 0.55, span: 0.45, ease: 'out' }, sp2: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'dispatched>queued': { sp1: { span: 0.3 }, sp2: { span: 0.3 }, arrow: { span: 0.5 }, box: { delay: 0.2, span: 0.7, ease: 'inOut' }, tape: { delay: 0.2, span: 0.7, ease: 'inOut' } },
  },
}));
