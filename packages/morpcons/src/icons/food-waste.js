/** @mc-source  Food Waste: wasted ↔ saved — an apple heading for the bin curves away and lands in a bowl instead. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, line, poly } from '../shapes.js';

const APPLE = blob([[17, 5], [18.8, 4], [20.3, 6.2], [19.2, 9], [17, 9.8], [14.8, 9], [13.7, 6.2], [15.2, 4]]);
const STEM = 'M 17 4.6 C 17 3.6 17.3 3 18 2.5';

export default registerMorpCon(defineMorpCon({
  name: 'food-waste',
  title: 'Food Waste',
  category: 'ecology',
  tier: 'paid',
  tags: ['food', 'waste', 'leftovers', 'save', 'reduce'],
  states: ['wasted', 'saved'],
  duration: 760,
  parts: {
    lid: { d: line(13.2, 12, 20.8, 12), saved: { opacity: 0.35 } },
    bin: { d: poly([14, 12], [14.8, 20.5], [19.2, 20.5], [20, 12]), saved: { opacity: 0.35 } },
    bowl: { d: 'M 2.5 15 L 11.5 15 ' + arc(7, 15, 4.5, 0, 180).replace(/^M [^A]+/, ''), opacity: 0.35, saved: { opacity: 1 } },
    base: { d: line(5.5, 20.5, 8.5, 20.5), opacity: 0.35, saved: { opacity: 1 } },
    apple: { d: APPLE, saved: { x: -10, y: 5.2 } },
    stem: { d: STEM, saved: { x: -10, y: 5.2 } },
  },
  transitions: {
    'wasted>saved': { apple: { span: 1, ease: 'inOut', hop: 4 }, stem: { span: 1, ease: 'inOut', hop: 4 }, bowl: { delay: 0.5, span: 0.5 }, base: { delay: 0.5, span: 0.5 } },
    'saved>wasted': { apple: { span: 1, ease: 'inOut', hop: 4 }, stem: { span: 1, ease: 'inOut', hop: 4 }, lid: { delay: 0.5, span: 0.5 }, bin: { delay: 0.5, span: 0.5 } },
  },
}));
