/** @mc-source  Tea: dry ↔ steeped — the teabag sinks into the cup leaving its string and tag swaying over the rim, and a water line draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'tea',
  title: 'Tea',
  category: 'food',
  tier: 'free',
  tags: ['tea', 'cup', 'teabag', 'drink', 'hot'],
  states: ['dry', 'steeped'],
  duration: 620,
  parts: {
    cup: { d: 'M 3 10 L 17 10 L 17 14 A 6 6 0 0 1 11 20 L 9 20 A 6 6 0 0 1 3 14 Z' },
    handle: { d: 'M 17 11.5 L 18 11.5 A 2.5 2.5 0 0 1 18 16.5 L 16.5 16.5' },
    water: { d: line(5.5, 12.75, 14.5, 12.75), draw: 0, steeped: { draw: 1 } },
    bag: { d: rect(8.25, 3.5, 3.5, 4, 1), steeped: { d: rect(8.25, 13.5, 3.5, 3, 1), opacity: 0 } },
    string: { d: line(10, 3.5, 10, 2), origin: [10, 12.75], steeped: { d: line(10, 12.75, 10, 6.5) } },
    tag: { d: rect(8.5, 2.5, 3, 3, 0.5), scale: 0, origin: [10, 12.75], steeped: { scale: 1 } },
  },
  transitions: {
    'dry>steeped': {
      bag: { span: 0.6, ease: 'out' },
      string: { span: 0.8, ease: 'out', wiggle: 6 },
      tag: { span: 0.8, ease: 'out', wiggle: 6 },
      water: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'steeped>dry': {
      water: { span: 0.35 },
      tag: { span: 0.35 },
      string: { delay: 0.15, span: 0.75 },
      bag: { delay: 0.15, span: 0.75, ease: 'outBack' },
    },
  },
}));
