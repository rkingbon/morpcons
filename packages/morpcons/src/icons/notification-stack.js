/** @mc-source  Notification Stack: one ↔ stacked — the card shifts down as two narrower cards slide up from behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const front = { y: -3, stacked: { y: 0 } };
const edge = (x0, x1, yTop, yBot) => `M ${x0} ${yBot} L ${x0} ${yTop + 1.5} Q ${x0} ${yTop} ${x0 + 1.5} ${yTop} L ${x1 - 1.5} ${yTop} Q ${x1} ${yTop} ${x1} ${yTop + 1.5} L ${x1} ${yBot}`;

export default registerMorpCon(defineMorpCon({
  name: 'notification-stack',
  title: 'Notification Stack',
  category: 'alerts',
  tier: 'paid',
  tags: ['notifications', 'stack', 'grouped', 'list', 'center', 'many'],
  states: ['one', 'stacked'],
  duration: 620,
  parts: {
    card: { d: rect(3, 10, 18, 10, 2.5), ...front },
    avatar: { d: circle(7.5, 15, 1.4), ...front },
    text: { d: line(11, 15, 17, 15), ...front },
    back1: { d: edge(5, 19, 7, 10), y: 3, opacity: 0, stacked: { y: 0, opacity: 1 } },
    back2: { d: edge(7, 17, 4, 7), y: 6, opacity: 0, stacked: { y: 0, opacity: 1 } },
  },
  timing: {
    card: { span: 0.55, ease: 'inOut' },
    avatar: { span: 0.55, ease: 'inOut' },
    text: { span: 0.55, ease: 'inOut' },
    back1: { delay: 0.2, span: 0.6, ease: 'outBack' },
    back2: { delay: 0.35, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'stacked>one': { back1: { delay: 0.1, span: 0.5, ease: 'in' }, back2: { delay: 0, span: 0.5, ease: 'in' } },
  },
}));
