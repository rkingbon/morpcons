/** @mc-source  Modal: closed ↔ open — a dialog window scales up from the center while the page behind it dims. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const WIN = rect(6.5, 8, 11, 9, 1.5);
const pop = { origin: [12, 12.5], opacity: 0, scale: 0.3, open: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'modal',
  title: 'Modal',
  category: 'layout',
  tier: 'free',
  tags: ['modal', 'dialog', 'popup', 'overlay', 'window', 'lightbox'],
  states: ['closed', 'open'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: WIN, fill: 1, maskWidth: 2.4, ...pop },
    frame: { d: rect(3, 4, 18, 16, 2), mask: 'm', open: { opacity: 0.4 } },
    page: { d: 'M 6.5 8.5 L 17.5 8.5 M 6.5 12 L 17.5 12 M 6.5 15.5 L 13 15.5', mask: 'm', open: { opacity: 0.4 } },
    win: { d: WIN, ...pop },
    text: { d: line(9.5, 12.5, 14.5, 12.5), ...pop },
  },
  timing: {
    m: { span: 0.7, ease: 'outBack' },
    win: { span: 0.7, ease: 'outBack' },
    text: { delay: 0.15, span: 0.7, ease: 'outBack' },
    frame: { span: 0.6 },
    page: { span: 0.6 },
  },
}));
