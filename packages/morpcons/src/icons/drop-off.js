/** @mc-source  Drop-off: idle → dropped — a parcel slides down through the slot into the drop box, which gives a small bump. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const bin = rect(4, 10, 16, 11, 2);

export default registerMorpCon(defineMorpCon({
  name: 'drop-off',
  title: 'Drop-off',
  category: 'shipping',
  tier: 'paid',
  tags: ['drop off', 'dropbox', 'send', 'post', 'parcel'],
  states: ['idle', 'dropped'],
  duration: 620,
  parts: {
    inside: { role: 'mask', d: bin, fill: 1, maskWidth: 1 },
    // Masks ride along with their part's transform, so the parcel falls by morphing d, not y.
    box: { d: rect(8.5, 2.5, 7, 6, 1), mask: 'inside', dropped: { d: rect(8.5, 14.5, 7, 6, 1) } },
    tape: { d: line(12, 2.5, 12, 5), mask: 'inside', dropped: { d: line(12, 14.5, 12, 17) } },
    bin: { d: bin },
    slot: { d: line(8, 13.5, 16, 13.5) },
    base: { d: line(9, 17.5, 15, 17.5) },
  },
  transitions: {
    'idle>dropped': { box: { span: 0.6, ease: 'in' }, tape: { span: 0.6, ease: 'in' }, bin: { delay: 0.55, span: 0.4, hop: -0.6 }, slot: { delay: 0.55, span: 0.4, hop: -0.6 }, base: { delay: 0.55, span: 0.4, hop: -0.6 } },
    'dropped>idle': { box: { span: 0.7, ease: 'outBack' }, tape: { span: 0.7, ease: 'outBack' } },
  },
}));
