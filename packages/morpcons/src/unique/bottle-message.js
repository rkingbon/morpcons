/** @mc-source  Message in a Bottle → Scroll — the cork pops, the bottle stands up and unrolls into a scroll; the rolled note becomes its lines of text. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, rect, resample } from '../shapes.js';

// Scroll: a sheet with rolled top and bottom edges. 12 points clockwise.
const scroll = [
  [4, 3.8, 0.6], [20, 3.8, 0.6], [20, 6.8, 0.6], [17.5, 6.8, 0], [17.5, 17.2, 0], [20, 17.2, 0.6],
  [20, 20.2, 0.6], [4, 20.2, 0.6], [4, 17.2, 0.6], [6.5, 17.2, 0], [6.5, 6.8, 0], [4, 6.8, 0.6],
];
// Bottle, drawn upright (the part is tilted 45° in the bottle state).
const bottle = align(resample([
  [10.9, 3.6, 0], [13.1, 3.6, 0], [13.1, 7.6, 0.4], [15.8, 11.4, 1],
  [15.8, 20.6, 0.45], [8.2, 20.6, 0.45], [8.2, 11.4, 1], [10.9, 7.6, 0.4],
], 12), scroll);

const O = [12, 12.2];
const tilt = { rotate: 45, x: 0.6, y: -0.8 };
const flat = { rotate: 0, x: 0, y: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'bottle-message',
  title: 'Message in a Bottle',
  category: 'communication',
  tier: 'paid',
  tags: ['bottle', 'message', 'scroll', 'letter', 'note', 'ocean', 'castaway', 'announcement', 'read'],
  states: ['bottle', 'scroll'],
  duration: 720,
  parts: {
    body: { d: blob(bottle), origin: O, ...tilt, scroll: { d: blob(scroll), ...flat } },
    cork: { d: rect(11.2, 0.9, 1.6, 2.7, 0.5), origin: O, ...tilt, scroll: { ...tilt, y: -4, x: 4, opacity: 0 } },
    // The rolled note inside the bottle becomes the scroll's text.
    note1: { d: line(11, 13.8, 11, 17.6), origin: O, ...tilt, scroll: { d: line(9, 10.2, 15, 10.2), ...flat } },
    note2: { d: line(13, 13.8, 13, 17.6), origin: O, ...tilt, scroll: { d: line(9, 13.8, 15, 13.8), ...flat } },
    rollTop: { d: line(6.5, 6.8, 17.5, 6.8), draw: 0, scroll: { draw: 1 } },
    rollBottom: { d: line(17.5, 17.2, 6.5, 17.2), draw: 0, scroll: { draw: 1 } },
  },
  transitions: {
    'bottle>scroll': {
      cork: { span: 0.35, ease: 'out' },
      body: { delay: 0.15, span: 0.75, ease: 'spring' },
      note1: { delay: 0.2, span: 0.75, ease: 'inOut' },
      note2: { delay: 0.25, span: 0.75, ease: 'inOut' },
      rollTop: { delay: 0.65, span: 0.35 },
      rollBottom: { delay: 0.65, span: 0.35 },
    },
    'scroll>bottle': {
      rollTop: { span: 0.25 },
      rollBottom: { span: 0.25 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      note1: { delay: 0.1, span: 0.7, ease: 'inOut' },
      note2: { delay: 0.1, span: 0.7, ease: 'inOut' },
      cork: { delay: 0.7, span: 0.3, ease: 'out' },
    },
  },
  loops: {
    bottle: (t) => {
      const rotate = Math.sin(t / 600) * 3;
      const y = Math.sin(t / 600 + 0.6) * 0.4;
      return { body: { rotate, y }, cork: { rotate, y }, note1: { rotate, y }, note2: { rotate, y } };
    },
  },
}));
