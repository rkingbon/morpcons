/** @mc-source  Unread Mail: read ↔ unread — the open flap folds shut and a dot badge pops onto the top corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const DOT = circle(20, 5, 2.6);
const pop = { origin: [20, 5], opacity: 0, scale: 0.3, unread: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-unread',
  title: 'Unread Mail',
  category: 'inbox',
  tier: 'free',
  tags: ['unread', 'mark unread', 'new mail', 'email', 'badge', 'notification'],
  states: ['read', 'unread'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: DOT, fill: 1, maskWidth: 2.6, ...pop },
    body: {
      d: 'M 2 10 L 2 18 A 2 2 0 0 0 4 20 L 20 20 A 2 2 0 0 0 22 18 L 22 10',
      mask: 'm',
      unread: { d: 'M 2 5 L 2 17 A 2 2 0 0 0 4 19 L 20 19 A 2 2 0 0 0 22 17 L 22 5' },
    },
    rim: { d: poly([2, 10], [12, 15.5], [22, 10]), mask: 'm', unread: { d: poly([2, 5], [12, 5], [22, 5]) } },
    flap: { d: poly([2, 10], [12, 3], [22, 10]), mask: 'm', unread: { d: poly([2, 5], [12, 12], [22, 5]) } },
    dot: { d: DOT, fill: 1, ...pop },
  },
  timing: {
    body: { span: 0.6 },
    rim: { span: 0.6 },
    flap: { span: 0.6, ease: 'inOut' },
    m: { delay: 0.5, span: 0.5, ease: 'outBack' },
    dot: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
}));
