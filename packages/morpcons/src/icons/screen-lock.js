/** @mc-source  Screen Lock: unlocked ↔ locked — the padlock's shackle drops shut in the middle of the phone and the screen goes dark around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const BODY = rect(8.5, 12, 7, 5.5, 1.3);
const SH_OPEN = 'M 10 9.5 L 10 8 A 2 2 0 0 1 14 8 L 14 12';
const SH_SHUT = 'M 10 12 L 10 10 A 2 2 0 0 1 14 10 L 14 12';

export default registerMorpCon(defineMorpCon({
  name: 'screen-lock',
  title: 'Screen Lock',
  category: 'privacy',
  tier: 'free',
  tags: ['screen lock', 'lock screen', 'auto lock', 'device', 'phone', 'idle'],
  states: ['unlocked', 'locked'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: `${BODY} ${SH_OPEN}`, fill: 1, maskWidth: 4.6, locked: { d: `${BODY} ${SH_SHUT}` } },
    phone: { d: rect(5, 2, 14, 20, 2.6), mask: 'm', locked: { fill: 1 } },
    body: { d: BODY },
    shackle: { d: SH_OPEN, locked: { d: SH_SHUT } },
  },
  transitions: {
    'unlocked>locked': { m: { span: 0.5, ease: 'outBack' }, shackle: { span: 0.5, ease: 'outBack' }, body: { delay: 0.3, span: 0.4, pop: 0.12 }, phone: { delay: 0.35, span: 0.65 } },
    'locked>unlocked': { phone: { span: 0.5 }, m: { delay: 0.35, span: 0.65, ease: 'outBack' }, shackle: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
