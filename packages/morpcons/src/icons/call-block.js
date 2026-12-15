/** @mc-source  Block Number: allowed ↔ blocked — a slash swipes across the handset and cuts a gap through it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';
const slash = line(20.5, 3.5, 3.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'call-block',
  title: 'Block Number',
  category: 'messaging',
  tier: 'paid',
  tags: ['block number', 'block caller', 'spam call', 'reject', 'phone', 'blocked'],
  states: ['allowed', 'blocked'],
  duration: 480,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, blocked: { draw: 1 } },
    handset: { d: handset, mask: 'gap' },
    slash: { d: slash, draw: 0, blocked: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'allowed>blocked': { slash: { span: 0.7 }, gap: { span: 0.7 }, handset: { delay: 0.4, span: 0.6, shake: 1.2 } },
    'blocked>allowed': { slash: { span: 0.55 }, gap: { span: 0.55 } },
  },
}));
