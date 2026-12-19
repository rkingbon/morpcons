/** @mc-source  Locked File: unlocked ↔ locked — the padlock on the page corner snaps its raised shackle shut. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const BODY = rect(14, 15, 8, 6, 1.5);
const SH_OPEN = 'M 16 12.5 L 16 10.5 A 2 2 0 0 1 20 10.5 L 20 15';
const SH_SHUT = 'M 16 15 L 16 13 A 2 2 0 0 1 20 13 L 20 15';

export default registerMorpCon(defineMorpCon({
  name: 'file-lock',
  title: 'Locked File',
  category: 'documents',
  tier: 'free',
  tags: ['locked file', 'protected', 'encrypted', 'private', 'secure document'],
  states: ['unlocked', 'locked'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: `${BODY} ${SH_OPEN}`, fill: 1, maskWidth: 2.4, locked: { d: `${BODY} ${SH_SHUT}` } },
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z', mask: 'm' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    body: { d: BODY, origin: [18, 21] },
    shackle: { d: SH_OPEN, locked: { d: SH_SHUT } },
  },
  timing: { shackle: { span: 0.6, ease: 'outBack' }, m: { span: 0.6, ease: 'outBack' } },
  transitions: { 'unlocked>locked': { body: { pop: 0.08, delay: 0.4, span: 0.6 } } },
}));
