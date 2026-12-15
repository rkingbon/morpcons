/** @mc-source  Incoming / Outgoing: incoming ↔ outgoing — the corner head folds into the shaft and unfolds at the far end, pointing away from the bar. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const inHead = (s) => poly([9, 15 - s], [9, 15], [9 + s, 15]);
const outHead = (s) => poly([19.5 - s, 4.5], [19.5, 4.5], [19.5, 4.5 + s]);

export default registerMorpCon(defineMorpCon({
  name: 'inbound',
  title: 'Incoming / Outgoing',
  category: 'pointers',
  tier: 'paid',
  tags: ['incoming', 'outgoing', 'inbound', 'outbound', 'call log', 'transaction'],
  states: ['incoming', 'outgoing'],
  duration: 520,
  parts: {
    bar: { d: poly([3.5, 14], [3.5, 20.5], [10, 20.5]) },
    shaft: { d: line(19.5, 4.5, 9, 15) },
    headIn: { d: inHead(6), outgoing: { d: inHead(0.5), opacity: 0 } },
    headOut: { d: outHead(0.5), opacity: 0, outgoing: { d: outHead(6), opacity: 1 } },
  },
  transitions: {
    'incoming>outgoing': {
      headIn: { span: 0.4, ease: 'in' },
      headOut: { delay: 0.35, span: 0.65, ease: 'outBack' },
      bar: { delay: 0.1, span: 0.5, hop: -0.8 },
    },
    'outgoing>incoming': {
      headOut: { span: 0.4, ease: 'in' },
      headIn: { delay: 0.35, span: 0.65, ease: 'outBack' },
      bar: { delay: 0.55, span: 0.45, hop: 0.8 },
    },
  },
}));
