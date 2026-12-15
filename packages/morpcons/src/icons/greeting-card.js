/** @mc-source  Greeting Card: closed ↔ open — the front cover swings open on its spine to reveal a small heart inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const HEART = 'M 16.5 15 C 13.5 13 13 11.5 13.6 10.4 C 14.3 9.2 15.8 9.3 16.5 10.6 C 17.2 9.3 18.7 9.2 19.4 10.4 C 20 11.5 19.5 13 16.5 15 Z';

export default registerMorpCon(defineMorpCon({
  name: 'greeting-card',
  title: 'Greeting Card',
  category: 'inbox',
  tier: 'paid',
  tags: ['greeting card', 'card', 'birthday', 'holiday', 'ecard', 'wishes'],
  states: ['closed', 'open'],
  duration: 680,
  parts: {
    back: {
      d: polygon([6, 3], [18, 3], [18, 21], [6, 21]),
      opacity: 0,
      open: { d: polygon([12, 3], [21, 3], [21, 21], [12, 21]), opacity: 1 },
    },
    cover: {
      d: polygon([6, 3], [18, 3], [18, 21], [6, 21]),
      open: { d: polygon([12, 3], [3, 5], [3, 19], [12, 21]) },
    },
    deco: { d: line(9.5, 16.5, 14.5, 16.5), open: { d: line(5.5, 15, 9.5, 15.5), opacity: 0 } },
    heart: { d: HEART, origin: [16.5, 12], opacity: 0, scale: 0.2, open: { opacity: 1, scale: 1 } },
  },
  timing: {
    cover: { span: 0.65, ease: 'inOut' },
    back: { span: 0.65, ease: 'inOut' },
    deco: { span: 0.4 },
    heart: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'open>closed': { heart: { delay: 0, span: 0.3 }, cover: { delay: 0.2, span: 0.8 }, back: { delay: 0.2, span: 0.8 } },
  },
}));
