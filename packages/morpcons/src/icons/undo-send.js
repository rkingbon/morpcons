/** @mc-source  Undo Send: sent ↔ recalled — the departing envelope reverses back into place under a curved return arrow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const away = { origin: [9, 15.5], x: 7, y: -2, scale: 0.75, opacity: 0.45, recalled: { x: 0, y: 0, scale: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'undo-send',
  title: 'Undo Send',
  category: 'inbox',
  tier: 'paid',
  tags: ['undo send', 'recall', 'unsend', 'cancel', 'email', 'mistake'],
  states: ['sent', 'recalled'],
  duration: 680,
  parts: {
    body: { d: rect(3, 11, 12, 9, 1.5), ...away },
    flap: { d: poly([3, 12.5], [9, 16.5], [15, 12.5]), ...away },
    arrow: { d: 'M 20.5 10 C 20.5 3.5 10.5 2.5 8.5 8.5', draw: 0, recalled: { draw: 1 } },
    head: { d: poly([5.8, 6.6], [8.5, 8.9], [10.6, 6.3]), opacity: 0, recalled: { opacity: 1 } },
  },
  transitions: {
    'sent>recalled': {
      arrow: { span: 0.55, ease: 'inOut' },
      head: { delay: 0.45, span: 0.2 },
      body: { delay: 0.3, span: 0.7, ease: 'outBack' },
      flap: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'recalled>sent': {
      head: { span: 0.2 },
      arrow: { span: 0.5 },
      body: { delay: 0.2, span: 0.8, ease: 'inOut' },
      flap: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
