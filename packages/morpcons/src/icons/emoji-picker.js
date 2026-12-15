/** @mc-source  Emoji Picker: closed ↔ open — the smiley shrinks up to make room and a row of three emoji slots pops out beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

// open: the face scaled to 0.61 about its new centre (12, 8.5)
const k = 5.5 / 9;
const P = (x, y) => [12 + (x - 12) * k, 8.5 + (y - 12) * k];
const slots = {};
[6, 12, 18].forEach((x, i) => {
  slots[`s${i}`] = { d: circle(x, 16, 0.2), origin: [x, 19.5], opacity: 0, open: { d: circle(x, 19.5, 1.5), opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'emoji-picker',
  title: 'Emoji Picker',
  category: 'messaging',
  tier: 'free',
  tags: ['emoji picker', 'emoji', 'smileys', 'insert emoji', 'keyboard', 'chat'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    face: { d: circle(12, 12, 9), open: { d: circle(12, 8.5, 5.5) } },
    eyeL: { d: circle(9, 9.5, 1), fill: 1, open: { d: circle(...P(9, 9.5), 0.65) } },
    eyeR: { d: circle(15, 9.5, 1), fill: 1, open: { d: circle(...P(15, 9.5), 0.65) } },
    smile: { d: arc(12, 11, 5, 35, 145), open: { d: arc(...P(12, 11), 5 * k, 35, 145) } },
    ...slots,
  },
  transitions: {
    'closed>open': {
      face: { span: 0.55, ease: 'inOut' }, eyeL: { span: 0.55, ease: 'inOut' }, eyeR: { span: 0.55, ease: 'inOut' }, smile: { span: 0.55, ease: 'inOut' },
      s0: { delay: 0.35, span: 0.5, ease: 'outBack' }, s1: { delay: 0.425, span: 0.5, ease: 'outBack' }, s2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'open>closed': {
      s0: { span: 0.4, ease: 'in' }, s1: { span: 0.4, ease: 'in' }, s2: { span: 0.4, ease: 'in' },
      face: { delay: 0.2, span: 0.8, ease: 'outBack' }, eyeL: { delay: 0.2, span: 0.8, ease: 'outBack' }, eyeR: { delay: 0.2, span: 0.8, ease: 'outBack' }, smile: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
