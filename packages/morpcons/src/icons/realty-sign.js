/** @mc-source  Realty Sign: for-sale ↔ sold — the hanging sign swings on its hooks and a sold strip slaps across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const HOOK = [13.75, 4];
const strip = polygon([7.5, 14.5], [20, 9], [20, 11.5], [7.5, 17]);

export default registerMorpCon(defineMorpCon({
  name: 'realty-sign',
  title: 'Realty Sign',
  category: 'architecture',
  tier: 'paid',
  tags: ['real', 'estate', 'sale', 'sold', 'property', 'listing', 'house'],
  states: ['for-sale', 'sold'],
  duration: 600,
  parts: {
    post: { d: 'M 4.5 21 L 4.5 4 L 20 4' },
    foot: { d: line(2.5, 21, 6.5, 21) },
    sign: { d: 'M 10 4 L 10 8 M 17.5 4 L 17.5 8 ' + rect(7.5, 8, 12.5, 8.5, 1.5), origin: HOOK },
    text1: { d: line(10.5, 11, 17, 11), origin: HOOK, sold: { d: line(10.5, 11, 10.5, 11), opacity: 0 } },
    text2: { d: line(10.5, 13.75, 15, 13.75), origin: HOOK, sold: { d: line(10.5, 13.75, 10.5, 13.75), opacity: 0 } },
    strip: { d: strip, fill: 1, origin: [13.75, 12.75], opacity: 0, scale: 1.5, sold: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'for-sale>sold': {
      sign: { wiggle: 7, ease: 'out' },
      text1: { span: 0.35, wiggle: 7 },
      text2: { span: 0.35, wiggle: 7 },
      strip: { delay: 0.35, span: 0.4, ease: 'in' },
    },
    'sold>for-sale': {
      strip: { span: 0.4 },
      sign: { delay: 0.2, span: 0.8, wiggle: 5 },
      text1: { delay: 0.35, span: 0.65, ease: 'out' },
      text2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
