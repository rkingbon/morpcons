/** @mc-source  Secure Folder: visible ↔ hidden — the folder's front flap swings shut and the padlock badge on its corner snaps closed. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const back = (R, end) =>
  `M 5 20 L 4 20 A 2 2 0 0 1 2 18 L 2 5 A 2 2 0 0 1 4 3 L 8 3 A 2 2 0 0 1 9.7 3.9 L 10.5 5.1 A 2 2 0 0 0 12.2 6 L ${R - 2} 6 A 2 2 0 0 1 ${R} 8 L ${R} ${end}`;
const front = (tl, tr, y, br) =>
  `M ${tl} ${y} L ${tr} ${y} L ${br} 18 A 2 2 0 0 1 ${br - 2} 20 L 4 20 A 2 2 0 0 1 2 18 Z`;

const BODY = rect(14.5, 16, 7, 5.5, 1.3);
const SH_OPEN = 'M 16.2 13.8 L 16.2 12.6 A 1.8 1.8 0 0 1 19.8 12.6 L 19.8 16';
const SH_SHUT = 'M 16.2 16 L 16.2 14.3 A 1.8 1.8 0 0 1 19.8 14.3 L 19.8 16';

export default registerMorpCon(defineMorpCon({
  name: 'secure-folder',
  title: 'Secure Folder',
  category: 'privacy',
  tier: 'paid',
  tags: ['secure folder', 'private folder', 'hidden files', 'vault', 'protected', 'files'],
  states: ['visible', 'hidden'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: `${BODY} ${SH_OPEN}`, fill: 1, maskWidth: 2.4, hidden: { d: `${BODY} ${SH_SHUT}` } },
    back: { d: back(20, 11), mask: 'm', hidden: { d: back(22, 10) } },
    front: { d: front(6, 22, 11, 20), mask: 'm', hidden: { d: front(2, 22, 10, 22) } },
    body: { d: BODY, origin: [18, 21.5] },
    shackle: { d: SH_OPEN, hidden: { d: SH_SHUT } },
  },
  transitions: {
    'visible>hidden': {
      back: { span: 0.5 }, front: { span: 0.5 },
      m: { delay: 0.4, span: 0.6, ease: 'outBack' }, shackle: { delay: 0.4, span: 0.6, ease: 'outBack' }, body: { delay: 0.6, span: 0.4, pop: 0.12 },
    },
    'hidden>visible': {
      m: { span: 0.45, ease: 'outBack' }, shackle: { span: 0.45, ease: 'outBack' },
      back: { delay: 0.35, span: 0.65, ease: 'outBack' }, front: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
